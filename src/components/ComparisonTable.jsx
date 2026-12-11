// Simple, mobile-safe comparison table used on core service pages.
export default function ComparisonTable({ id, title, intro, head, rows, note }) {
  return (
    <section className="py-14 bg-white border-t border-slate-200" aria-labelledby={id}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <h2 id={id} className="text-2xl sm:text-3xl font-black text-slate-900">{title}</h2>
        {intro ? <p className="text-slate-700 leading-relaxed max-w-3xl">{intro}</p> : null}
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-teal-50 text-slate-900">
              <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-bold border-b border-slate-200">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="odd:bg-white even:bg-slate-50">
                  {r.map((c, i) => i === 0
                    ? <th key={i} scope="row" className="px-4 py-3 font-semibold text-slate-900 border-b border-slate-100 align-top">{c}</th>
                    : <td key={i} className="px-4 py-3 text-slate-700 border-b border-slate-100 align-top">{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {note ? <p className="text-xs text-slate-500">{note}</p> : null}
      </div>
    </section>
  );
}
