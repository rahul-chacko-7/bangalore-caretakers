// Single source of truth for the site's information architecture.
// Header, footer, the /services hub, the guides hub, visible breadcrumbs,
// BreadcrumbList schema and "more in this category" links all read from here,
// so a new page only needs to be added once to appear in the right category.
// URLs are unchanged from the WordPress-era paths (see vercel.json redirects).

export const SERVICE_CATEGORIES = [
  {
    id: 'residential-care',
    name: 'Old age home & residential care',
    short: 'Residential care',
    intro: 'Long-term and short-stay care at our Kothanur facility, with nursing staff on site.',
    pages: [
      { path: '/old-age-homes-bangalore', name: 'Old age home with medical care', desc: 'Rooms, nursing support and daily care in Kothanur' },
      { path: '/home-for-24-hour-nursing-care-in-bangalore', name: '24-hour nursing home', desc: 'Round-the-clock skilled nursing for dependent seniors' },
      { path: '/assisted-living-senior-care-bangalore', name: 'Assisted living', desc: 'Help with daily living while staying independent' },
      { path: '/residential-care-physical-disabilities-bangalore', name: 'Home for physically disabled adults', desc: 'Residential care for physical disabilities' },
      { path: '/residential-care-intellectual-disabilities-bangalore', name: 'Home for intellectually disabled adults', desc: 'Supervised residential care and daily routines' },
      { path: '/rehabilitation-centre-bangalore', name: 'Psychiatric rehabilitation centre', desc: 'Structured rehabilitation and supervision' },
      { path: '/best-old-age-home-services-in-bangalore', name: 'How to compare old age homes', desc: 'What to check before choosing a home' },
    ],
  },
  {
    id: 'home-care',
    name: 'Home nursing & caretakers',
    short: 'Care at home',
    intro: 'Nurses and caretakers who come to your home across Bangalore, in 8–10, 12 or 24-hour shifts.',
    pages: [
      { path: '/home-nursing-services-bangalore', name: 'Home nursing services', desc: 'Male and female nurses for 12 or 24-hour duty' },
      { path: '/caretaker-at-home-bangalore', name: 'Caretaker at home', desc: '8, 12 and 24-hour caretaker shifts' },
      { path: '/elderly-care-in-bangalore', name: 'Elderly care services', desc: 'Day-to-day support for seniors at home' },
      { path: '/post-surgery-rehabilitation-care', name: 'Post-surgery care', desc: 'Recovery support after hospital discharge' },
    ],
  },
  {
    id: 'condition-care',
    name: 'Care for specific conditions',
    short: 'Condition care',
    intro: 'Care plans for common long-term conditions, at home or at our care home.',
    pages: [
      { path: '/dementia-alzheimers-care-bangalore', name: "Dementia & Alzheimer's care", desc: 'Memory care at home or in residence' },
      { path: '/bedridden-patient-care-bangalore', name: 'Bedridden patient care', desc: 'Positioning, hygiene and pressure-sore prevention' },
      { path: '/stroke-paralysis-care-bangalore', name: 'Stroke & paralysis care', desc: 'Rehabilitation and daily support after a stroke' },
      { path: '/parkinsons-care-bangalore', name: "Parkinson's care", desc: 'Mobility, medication and fall-risk support' },
      { path: '/diabetic-care-bangalore', name: 'Diabetic care', desc: 'Sugar monitoring, insulin and foot care' },
      { path: '/palliative-cancer-care-bangalore', name: 'Palliative & cancer care', desc: 'Comfort-focused care and symptom support' },
    ],
  },
  {
    id: 'specialised-nursing',
    name: 'Specialised nursing procedures',
    short: 'Specialised nursing',
    hub: '/specialized-nursing-care',
    intro: 'Skilled nursing for tubes, lines, stomas and wounds, at home or at our facility.',
    pages: [
      { path: '/specialized-nursing-care', name: 'Specialised nursing overview', desc: 'All procedure-based nursing in one place' },
      { path: '/tracheostomy-care-in-bangalore', name: 'Tracheostomy care', desc: 'Suctioning, tube care and monitoring' },
      { path: '/oxygen-supportive-care-bangalore', name: 'Oxygen supportive care', desc: 'Oxygen therapy support and monitoring' },
      { path: '/feeding-tube-care-in-bangalore', name: "Feeding tube care (Ryle's & PEG)", desc: 'Tube feeding and site care' },
      { path: '/catheter-care-bangalore', name: 'Catheter care', desc: 'Catheter hygiene and changes' },
      { path: '/colostomy-care-in-bangalore', name: 'Colostomy & stoma care', desc: 'Bag changes and skin care' },
      { path: '/wound-care-in-bangalore', name: 'Wound care & dressing', desc: 'Dressings, bedsores and post-op wounds' },
    ],
  },
];

export const LOCATIONS = {
  id: 'areas',
  name: 'Areas we serve',
  intro: 'Home nursing and elderly care in these Bangalore localities. Our care home is in Kothanur.',
  pages: [
    { path: '/elderly-care-indiranagar', name: 'Indiranagar' },
    { path: '/elderly-care-jayanagar', name: 'Jayanagar' },
    { path: '/elderly-care-whitefield', name: 'Whitefield' },
    { path: '/elderly-care-electronic-city', name: 'Electronic City' },
    { path: '/elderly-care-yelahanka', name: 'Yelahanka' },
  ],
};

// Guides: blog posts (/blog/...) and the longer care guides (/care-guides/...).
export const GUIDE_TOPICS = [
  {
    id: 'costs',
    name: 'Costs & planning',
    guides: [
      { path: '/blog/cost-of-old-age-homes-in-bangalore-2026-price-guide', name: 'Old age home & home nursing costs (2026)' },
      { path: '/blog/home-attendant-for-elderly-bangalore-cost-per-month', name: 'Home attendant cost per month' },
      { path: '/blog/12-hour-home-care-duty-bangalore', name: '12-hour duty home care: shifts and cost' },
      { path: '/blog/icu-setup-at-home-bangalore-cost-guide', name: 'ICU setup at home: cost & equipment' },
      { path: '/care-guides/affordable-free-old-age-homes-bangalore', name: 'Affordable and free old age homes' },
    ],
  },
  {
    id: 'choosing-old-age-home',
    name: 'Choosing an old age home',
    guides: [
      { path: '/blog/how-to-choose-old-age-home-bangalore', name: 'How to choose an old age home' },
      { path: '/blog/home-care-vs-old-age-home-bangalore', name: 'Home care vs old age home' },
      { path: '/blog/old-age-home-facility-visit-checklist-bangalore', name: 'Old age home visit checklist' },
    ],
  },
  {
    id: 'home-nursing',
    name: 'Home nursing & caretakers',
    guides: [
      { path: '/blog/12-hour-vs-24-hour-home-nursing-bangalore', name: '12-hour vs 24-hour home nursing' },
      { path: '/blog/home-nursing-services-near-me-bangalore-guide', name: 'Home nursing near me: area guide' },
      { path: '/care-guides/home-nurses-male-female-bangalore', name: 'Male and female home nurses' },
      { path: '/blog/post-surgery-nursing-care-checklist', name: 'Post-surgery home care checklist' },
      { path: '/blog/physiotherapy-at-home-bangalore-guide', name: 'Physiotherapy at home' },
    ],
  },
  {
    id: 'conditions',
    name: 'Conditions & recovery',
    guides: [
      { path: '/blog/dementia-home-care-guide-bangalore', name: "Dementia & Alzheimer's home care guide" },
      { path: '/blog/parkinsons-disease-care-home-bangalore', name: "Parkinson's care at home" },
      { path: '/blog/stroke-paralysis-home-rehabilitation-bangalore', name: 'Stroke & paralysis rehabilitation at home' },
      { path: '/blog/palliative-care-bangalore-home-cost-cancer-guide', name: 'Palliative & cancer care at home: costs' },
      { path: '/blog/residential-care-physical-intellectual-disabilities-bangalore', name: 'Residential care for adults with disabilities' },
    ],
  },
  {
    id: 'nri-families',
    name: 'NRI & family guides',
    guides: [
      { path: '/care-guides/nri-family-elder-care-bangalore', name: 'NRI guide to arranging elder care' },
      { path: '/blog/nri-guide-arranging-elder-care-bangalore', name: 'Caring for parents from abroad: NRI checklist' },
    ],
  },
];

export const COMPANY_PAGES = [
  { path: '/about-bangalore-caretakers', name: 'About us' },
  { path: '/contact-us', name: 'Contact us' },
  { path: '/caretaker-nursing-jobs-bangalore', name: 'Caretaker & nursing jobs' },
  { path: '/care-giver-training-center-in-bangalore', name: 'Caregiver training' },
  { path: '/privacy-policy', name: 'Privacy policy' },
  { path: '/terms-of-service', name: 'Terms of service' },
];

export const SERVICES_HUB = { path: '/services', name: 'Services' };
export const GUIDES_HUB = { path: '/blog', name: 'Guides' };

const trimSlash = path => (path.length > 1 ? path.replace(/\/+$/, '') : path);

export function serviceCategoryFor(pathname) {
  const path = trimSlash(pathname);
  return SERVICE_CATEGORIES.find(category => category.pages.some(page => page.path === path)) || null;
}

export function guideTopicFor(pathname) {
  const path = trimSlash(pathname);
  return GUIDE_TOPICS.find(topic => topic.guides.some(guide => guide.path === path)) || null;
}

export function isLocationPage(pathname) {
  return LOCATIONS.pages.some(page => page.path === trimSlash(pathname));
}

// Parent trail (without the current page) for visible breadcrumbs and BreadcrumbList.
export function breadcrumbParents(pathname) {
  const path = trimSlash(pathname);
  if (path === '/') return [];
  const home = { name: 'Home', path: '/' };
  const category = serviceCategoryFor(path);
  if (category) {
    const trail = [home, SERVICES_HUB];
    if (category.hub && category.hub !== path) trail.push({ name: category.short, path: category.hub });
    return trail;
  }
  if (isLocationPage(path)) return [home, SERVICES_HUB];
  if (path.startsWith('/blog/') || path.startsWith('/care-guides/')) return [home, GUIDES_HUB];
  return [home];
}

// Every service page in one flat list, for menus and checks.
export const ALL_SERVICE_PAGES = SERVICE_CATEGORIES.flatMap(category => category.pages);

const LABELS = new Map([
  ...ALL_SERVICE_PAGES.map(page => [page.path, page.name]),
  ...LOCATIONS.pages.map(page => [page.path, `Elderly care in ${page.name}`]),
  ...GUIDE_TOPICS.flatMap(topic => topic.guides.map(guide => [guide.path, guide.name])),
  ...COMPANY_PAGES.map(page => [page.path, page.name]),
  [SERVICES_HUB.path, 'All services'],
  [GUIDES_HUB.path, 'Guides'],
]);

// Short label for a known page, or null for unknown paths (e.g. the 404 page).
export function pageLabel(pathname) {
  return LABELS.get(trimSlash(pathname)) || null;
}
