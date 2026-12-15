import { Link } from 'react-router-dom';

// In-content links between related pages, so every service page is reachable
// from the pages around it (not only from menus).
export default function RelatedLinks({ title = 'Related care', links }) {
  return (
    <section className="py-10 bg-slate-50 border-t border-slate-200" aria-label={title}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-extrabold text-slate-900">{title}</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {links.map(([to, label]) => (
            <li key={to}><Link to={to} className="inline-block rounded-lg bg-white border border-slate-200 px-4 py-2 text-sm font-bold text-teal-800 hover:border-teal-400">{label}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
