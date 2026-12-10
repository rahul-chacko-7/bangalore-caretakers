// Short "Further reading" list of independent health sources, so families and
// AI answer engines can check the medical background behind a care page.
export default function Sources({ items }) {
  if (!items?.length) return null;
  return (
    <section className="py-10 bg-white border-t border-slate-200" aria-labelledby="sources-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        <h2 id="sources-heading" className="text-lg font-extrabold text-slate-900">Further reading from health authorities</h2>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
          {items.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">{s.label}</a></li>
          ))}
        </ul>
        <p className="text-xs text-slate-500">This page gives general care information. Always follow the treating doctor's advice for your family member.</p>
      </div>
    </section>
  );
}
