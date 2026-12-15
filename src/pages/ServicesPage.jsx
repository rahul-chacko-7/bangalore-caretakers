import { Link } from 'react-router-dom';
import { Phone, ArrowRight, MapPin, BookOpen } from 'lucide-react';
import SEO from '../components/SEO';
import { GENERAL_INFO } from '../data/keywordsData';
import { SERVICE_CATEGORIES, LOCATIONS, GUIDE_TOPICS } from '../data/siteStructure';
import { SITE_URL } from '../data/site';

// Hub for every service page, grouped by category. Header, footer and
// breadcrumbs link here, and each category section has a stable #id.
export default function ServicesPage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Care services from Bangalore Care Takers',
    url: `${SITE_URL}/services`,
    about: { '@id': `${SITE_URL}/#business` },
    hasPart: SERVICE_CATEGORIES.map(category => ({
      '@type': 'ItemList',
      name: category.name,
      itemListElement: category.pages.map((page, index) => ({ '@type': 'ListItem', position: index + 1, name: page.name, url: `${SITE_URL}${page.path}` })),
    })),
  };

  return (
    <div className="bg-slate-50">
      <SEO
        title="All Care Services | Bangalore Care Takers"
        description="Every care service from Bangalore Care Takers in one place: old age home in Kothanur, home nursing, caretakers, dementia, stroke and specialised nursing."
        canonicalPath="/services"
        schemaData={schemaData}
      />

      <section className="bg-gradient-to-r from-teal-900 via-slate-900 to-teal-950 text-white py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Our care services in Bangalore</h1>
          <p className="mt-4 max-w-3xl text-slate-300 text-base md:text-lg">
            Bangalore Care Takers runs a care home in Kothanur and sends nurses and caretakers to homes across Bangalore.
            Services are grouped below by where care happens and what it is for. Each page explains what is included and how care starts.
          </p>
          <nav aria-label="Service categories" className="mt-6 flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map(category => (
              <a key={category.id} href={`#${category.id}`} className="rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-sm font-semibold hover:bg-white/20">{category.short}</a>
            ))}
            <a href={`#${LOCATIONS.id}`} className="rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-sm font-semibold hover:bg-white/20">Areas</a>
          </nav>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {SERVICE_CATEGORIES.map(category => (
          <section key={category.id} id={category.id} aria-labelledby={`${category.id}-heading`} className="scroll-mt-28">
            <h2 id={`${category.id}-heading`} className="text-2xl md:text-3xl font-extrabold text-slate-900">{category.name}</h2>
            <p className="mt-2 text-slate-600 max-w-3xl">{category.intro}</p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.pages.map(page => (
                <li key={page.path}>
                  <Link to={page.path} className="group block h-full rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:border-teal-500 hover:shadow-md transition">
                    <span className="flex items-center justify-between font-bold text-slate-900 group-hover:text-teal-700">
                      {page.name} <ArrowRight className="w-4 h-4 text-teal-600" aria-hidden="true" />
                    </span>
                    <span className="mt-1 block text-sm text-slate-600">{page.desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section id={LOCATIONS.id} aria-labelledby="areas-heading" className="scroll-mt-28">
          <h2 id="areas-heading" className="text-2xl md:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
            <MapPin className="w-6 h-6 text-teal-600" aria-hidden="true" /> {LOCATIONS.name}
          </h2>
          <p className="mt-2 text-slate-600 max-w-3xl">{LOCATIONS.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {LOCATIONS.pages.map(page => (
              <li key={page.path}>
                <Link to={page.path} className="inline-block rounded-full bg-white border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 hover:border-teal-500 hover:text-teal-800">
                  Elderly care in {page.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="guides-heading" className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
          <h2 id="guides-heading" className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-700" aria-hidden="true" /> Guides for families
          </h2>
          <p className="mt-2 text-slate-700">Not sure which kind of care fits? Our guides cover costs, choosing a home, home nursing and specific conditions.</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {GUIDE_TOPICS.map(topic => (
              <li key={topic.id}><Link to={`/blog#${topic.id}`} className="font-bold text-teal-800 underline">{topic.name}</Link></li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl bg-slate-900 text-white p-8 text-center">
          <h2 className="text-2xl font-extrabold">Talk to the care team</h2>
          <p className="mt-2 text-slate-300">Call to discuss the care needed, availability and a visit to the Kothanur facility.</p>
          <a href={`tel:${GENERAL_INFO.phoneRaw}`} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 font-extrabold text-slate-950 hover:bg-amber-500">
            <Phone className="w-4 h-4" aria-hidden="true" /> Call {GENERAL_INFO.phone}
          </a>
        </section>
      </div>
    </div>
  );
}
