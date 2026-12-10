export const SITE_URL = 'https://bangalorecaretakers.in';
export const SITE_NAME = 'Bangalore Care Takers';
export const SITE_TITLE = 'Old Age Home in Bangalore | Bangalore Care Takers';
export const SITE_DESCRIPTION = 'Explore elderly care, nursing support and assisted living at Bangalore Care Takers in Kothanur. Call to discuss care needs or arrange a facility visit.';
export const SOCIAL_IMAGE = `${SITE_URL}/assets/social-preview.jpg`;
export const BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'MedicalBusiness'],
  '@id': `${SITE_URL}/#business`,
  name: 'Bangalore Care Takers', url: `${SITE_URL}/`,
  telephone: '+917760506666', email: 'info@bangalorecaretakers.in',
  description: SITE_DESCRIPTION,
  priceRange: '₹₹',
  hasMap: 'https://maps.google.com/?cid=2967591186352388120',
  geo: { '@type': 'GeoCoordinates', latitude: 13.067664, longitude: 77.6560081 },
  currenciesAccepted: 'INR',
  serviceType: ['Residential senior care', 'Home nursing', 'Dementia care', 'Palliative care', 'Assisted living', 'Rehabilitation'],
  knowsAbout: ['elderly care', 'old age home', 'home nursing', 'caretaker at home', 'dementia care', "Alzheimer's care", "Parkinson's care", 'palliative care', 'stroke rehabilitation', 'paralysis care', 'diabetic care', 'post-surgery care', 'tracheostomy care', 'feeding tube care', 'wound care', 'bedridden patient care'],
  sameAs: ['https://www.facebook.com/BangaloreCareTakers/', 'https://x.com/bangalorecare', 'https://www.linkedin.com/company/bangalore-care-takers/', 'https://www.instagram.com/bangalore_care_takers/', 'https://maps.google.com/?cid=2967591186352388120'],
  image: SOCIAL_IMAGE, logo: `${SITE_URL}/assets/site-logo.png`,
  address: { '@type': 'PostalAddress', streetAddress: '206, BCT Nagar, Athmavidyanagar Layout, Kothanur Post, Doddagubbi Road', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', postalCode: '560077', addressCountry: 'IN' },
  areaServed: [{ '@type': 'City', name: 'Bengaluru' }, { '@type': 'AdministrativeArea', name: 'Karnataka' }],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' }]
};
