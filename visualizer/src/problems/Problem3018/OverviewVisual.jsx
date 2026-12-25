export default function OverviewVisual() {
  const removals = [[0, 1], [2, 4], [3, 3]]
  return (
    <div className="ov3018" role="img" aria-label="Process removal queries one at a time, stopping at the first one that makes the array infeasible">
      <style>{`
        .ov3018 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3018 .q { display: flex; gap: 10px; align-items: center; padding: 4px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; }
        .ov3018 .ok { color: #16a34a; }
        .ov3018 .stop { color: #dc2626; font-weight: 700; animation: ov3018-s 3s ease-in-out infinite; }
        .ov3018 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3018-s { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3018 * { animation: none !important } }
      `}</style>
      {removals.map(([l, r], i) => (
        <div key={i} className={`q ${i === 2 ? 'stop' : 'ok'}`}>
          <span>remove [{l}, {r}]</span>
          <span>{i === 2 ? 'stop' : 'ok'}</span>
        </div>
      ))}
      <div className="info">count the queries that succeed before the first failure</div>
    </div>
  )
}
