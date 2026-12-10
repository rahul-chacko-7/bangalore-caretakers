import { Star } from 'lucide-react';
import { GOOGLE_RATING, GOOGLE_MAPS_URL, GOOGLE_REVIEWS } from '../data/googleReviews';

const Stars = ({ value, size = 'w-4 h-4' }) => (
  <span className="inline-flex" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} className={`${size} ${n <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} aria-hidden="true" />
    ))}
  </span>
);

// Real Google reviews, kept in src/data/googleReviews.js and prerendered into the page.
export default function GoogleReviews() {
  const data = { ...GOOGLE_RATING, mapsUrl: GOOGLE_MAPS_URL, reviews: GOOGLE_REVIEWS };
  return (
    <section className="py-16 bg-white border-y border-slate-200 px-4" aria-labelledby="google-reviews-heading">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 id="google-reviews-heading" className="text-3xl font-black text-slate-900">What families say on Google</h2>
            {data.rating ? (
              <p className="mt-2 flex items-center gap-2 text-slate-700">
                <span className="text-2xl font-black text-slate-900">{data.rating.toFixed(1)}</span>
                <Stars value={data.rating} size="w-5 h-5" />
                <span>from {data.count} Google reviews</span>
              </p>
            ) : null}
          </div>
          {data.mapsUrl ? (
            <a href={data.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">See all reviews on Google</a>
          ) : null}
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.reviews.map((r, i) => (
            <li key={i} className="p-5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <Stars value={r.rating} />
                <span className="text-xs text-slate-500">{r.when}</span>
              </div>
              <p className="text-slate-700 leading-relaxed line-clamp-6">{r.text}</p>
              <p className="mt-auto text-sm font-bold text-slate-900">
                {r.authorUrl ? <a href={r.authorUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">{r.author}</a> : r.author}
                <span className="font-normal text-slate-500"> · Google review</span>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-slate-500">Selected reviews from our Google Maps listing, shortened in places with spelling fixes. Rating checked {data.checked}.</p>
      </div>
    </section>
  );
}
