// Vercel serverless function: GET /api/reviews
// Returns the Google rating and up to 5 latest reviews for Bangalore Care Takers
// from the Places API (New). Needs GOOGLE_PLACES_API_KEY in Vercel env vars;
// GOOGLE_PLACE_ID is optional (looked up by name when missing).
const PLACES = 'https://places.googleapis.com/v1';
const SEARCH_TEXT = 'Bangalore Care Takers, Kothanur, Bengaluru 560077';

async function findPlaceId(key) {
  const res = await fetch(`${PLACES}/places:searchText`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'places.id,places.displayName' },
    body: JSON.stringify({ textQuery: SEARCH_TEXT, maxResultCount: 3 }),
  });
  if (!res.ok) throw new Error(`searchText ${res.status}`);
  const { places = [] } = await res.json();
  // Only accept our own listing, never a similarly named business.
  const match = places.find((p) => /care\s*takers/i.test(p.displayName?.text || ''));
  return match?.id;
}

export default async function handler(req, res) {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return res.status(503).json({ error: 'not_configured' });
  try {
    const placeId = process.env.GOOGLE_PLACE_ID || (await findPlaceId(key));
    if (!placeId) return res.status(404).json({ error: 'place_not_found' });
    const detail = await fetch(`${PLACES}/places/${encodeURIComponent(placeId)}?languageCode=en`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'displayName,rating,userRatingCount,googleMapsUri,reviews' },
    });
    if (!detail.ok) throw new Error(`details ${detail.status}`);
    const p = await detail.json();
    const reviews = (p.reviews || [])
      .filter((r) => r.text?.text)
      .slice(0, 5)
      .map((r) => ({
        rating: r.rating,
        text: r.text.text,
        when: r.relativePublishTimeDescription,
        author: r.authorAttribution?.displayName || 'Google user',
        authorUrl: r.authorAttribution?.uri || null,
        reviewUrl: r.googleMapsUri || null,
      }));
    // Cache at Vercel's edge for a day so the API is called rarely.
    res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate=604800');
    return res.status(200).json({
      name: p.displayName?.text,
      rating: p.rating ?? null,
      count: p.userRatingCount ?? 0,
      mapsUrl: p.googleMapsUri || null,
      reviews,
    });
  } catch (error) {
    console.error('reviews', error.message);
    return res.status(502).json({ error: 'upstream_failed' });
  }
}
