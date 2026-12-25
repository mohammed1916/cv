export default function OverviewVisual() {
  const items = [['gold', 6, 3], ['silver', 4, 2], ['bronze', 2, 1]]
  const cap = 7
  let used = 0
  let value = 0
  const taken = items.map(([name, w, v]) => {
    const take = used + w <= cap
    if (take) { used += w; value += v }
    return { name, take }
  })
  return (
    <div className="ov3052" role="img" aria-label="Fill a capacity with whole categories in a greedy order, taking the best value per weight first">
      <style>{`
        .ov3052 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3052 .bag { width: 240px; height: 26px; border: 2px solid var(--border); border-radius: 6px; background: var(--surface2); overflow: hidden; display: flex; }
        .ov3052 .fill { background: var(--primary); height: 100%; animation: ov3052-f 4s ease-in-out infinite; }
        .ov3052 .row { display: flex; gap: 8px; }
        .ov3052 .c { padding: 4px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov3052 .in { border-color: var(--primary); color: var(--primary); font-weight: 700; }
        .ov3052 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3052-f { 0% { width: 0 } 60%, 100% { width: ${Math.round((used / cap) * 100)}% } }
        @media (prefers-reduced-motion: reduce) { .ov3052 * { animation: none !important } }
      `}</style>
      <div className="bag"><div className="fill" /></div>
      <div className="row">
        {taken.map(t => <span key={t.name} className={`c ${t.take ? 'in' : ''}`}>{t.name}</span>)}
      </div>
      <div className="info">whole categories only; greedy picks what still fits, value {value}</div>
    </div>
  )
}
