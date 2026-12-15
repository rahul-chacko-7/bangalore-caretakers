import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { breadcrumbParents, pageLabel } from '../data/siteStructure';

// Visible breadcrumb trail. Matches the BreadcrumbList schema built in <SEO>,
// since both come from src/data/siteStructure.js.
export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const label = pageLabel(pathname);
  if (pathname === '/' || !label) return null;
  const parents = breadcrumbParents(pathname);

  return (
    <nav aria-label="Breadcrumb" className="bg-white border-b border-slate-200">
      <ol className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center gap-1 text-xs text-slate-500">
        {parents.map(crumb => (
          <li key={crumb.path} className="inline-flex items-center gap-1">
            <Link to={crumb.path} className="font-semibold text-teal-700 hover:underline">{crumb.name}</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" aria-hidden="true" />
          </li>
        ))}
        <li aria-current="page" className="font-semibold text-slate-700">{label}</li>
      </ol>
    </nav>
  );
}
