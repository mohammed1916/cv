export default function OverviewVisual() {
  const rows = [[2, 3], [1, 4]]
  const total = rows.reduce((s, [n, c]) => s + n * c, 0)
  const orders = rows.reduce((s, [n]) => s + n, 0)
  return (
    <div className="ov2985" role="img" aria-label="Compressed rows give how many orders had each item count; the mean is total items over orders">
      <style>{`
        .ov2985 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2985 table { border-collapse: collapse; }
        .ov2985 td, .ov2985 th { padding: 4px 12px; border: 1px solid var(--border); text-align: center; }
        .ov2985 th { background: var(--surface2); color: var(--text-dim); font-weight: 600; }
        .ov2985 .res { color: var(--primary); font-weight: 700; animation: ov2985-p 3.2s ease-in-out infinite; }
        .ov2985 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2985-p { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2985 * { animation: none !important } }
      `}</style>
      <table>
        <thead><tr><th>orders</th><th>items each</th></tr></thead>
        <tbody>{rows.map(([n, c]) => <tr key={c}><td>{n}</td><td>{c}</td></tr>)}</tbody>
      </table>
      <div className="res">mean = {total} ÷ {orders} = {(total / orders).toFixed(2)}</div>
      <div className="info">weight each item count by how many orders share it</div>
    </div>
  )
}
