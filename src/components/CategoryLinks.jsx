import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { serviceCategoryFor, isLocationPage, LOCATIONS, SERVICES_HUB } from '../data/siteStructure';

// "More in this category" links shown at the end of every service and area
// page, so each page links to its siblings and back to its hub.
function LinkBlock({ heading, links, hub }) {
  return (
    <section aria-labelledby="category-links-heading" className="bg-slate-100 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 id="category-links-heading" className="text-xl font-extrabold text-slate-900">{heading}</h2>
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {links.map(link => (
            <li key={link.path}>
              <Link to={link.path} className="block rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 hover:border-teal-500 hover:text-teal-800">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link to={hub.path} className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-teal-700 hover:underline">
          {hub.label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default function CategoryLinks() {
  const { pathname } = useLocation();
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  const category = serviceCategoryFor(path);
  if (category) {
    return (
      <LinkBlock
        heading={`More ${category.name.toLowerCase()}`}
        links={category.pages.filter(page => page.path !== path)}
        hub={{ path: `${SERVICES_HUB.path}#${category.id}`, label: 'See all our services' }}
      />
    );
  }

  if (isLocationPage(path)) {
    return (
      <LinkBlock
        heading="Other areas we serve"
        links={LOCATIONS.pages.filter(page => page.path !== path).map(page => ({ path: page.path, name: `Elderly care in ${page.name}` }))}
        hub={{ path: `${SERVICES_HUB.path}#${LOCATIONS.id}`, label: 'See all our services' }}
      />
    );
  }

  // Blog posts and care guides have their own related-guides section.
  return null;
}
