export default function OverviewVisual() {
  const brands = ['A', 'B', 'C']
  const sellers = [
    { name: 'S1', has: ['A', 'B', 'C'] },
    { name: 'S2', has: ['A', 'C'] },
  ]
  return (
    <div className="ov2922" role="img" aria-label="A seller qualifies only when their orders cover every brand">
      <style>{`
        .ov2922 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2922 table { border-collapse: collapse; }
        .ov2922 td, .ov2922 th { padding: 5px 10px; border: 1px solid var(--border); text-align: center; }
        .ov2922 th { color: var(--text-dim); font-weight: 600; background: var(--surface2); }
        .ov2922 .y { color: var(--primary); font-weight: 700; animation: ov2922-tick 3s ease-in-out infinite; }
        .ov2922 .n { color: var(--text-dim); }
        .ov2922 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2922-tick { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2922 * { animation: none !important } }
      `}</style>
      <table>
        <thead><tr><th>seller</th>{brands.map(b => <th key={b}>{b}</th>)}</tr></thead>
        <tbody>
          {sellers.map(s => (
            <tr key={s.name}>
              <td>{s.name}</td>
              {brands.map(b => <td key={b} className={s.has.includes(b) ? 'y' : 'n'}>{s.has.includes(b) ? '✓' : '–'}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="info">keep sellers whose checks cover every brand column</div>
    </div>
  )
}
