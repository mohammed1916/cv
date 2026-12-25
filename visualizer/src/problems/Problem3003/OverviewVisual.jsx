export default function OverviewVisual() {
  const s = 'abcab'
  const cuts = [2]
  const parts = []
  let st = 0
  for (const c of [...cuts, s.length]) { parts.push(s.slice(st, c)); st = c }
  return (
    <div className="ov3003" role="img" aria-label="Cut the string into partitions with at most k distinct letters each, where one letter may be changed first to increase the count">
      <style>{`
        .ov3003 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 14px; font-family: monospace; }
        .ov3003 .row { display: flex; gap: 10px; }
        .ov3003 .part { display: flex; gap: 3px; padding: 4px 6px; border: 2px solid var(--border); border-radius: 8px; animation: ov3003-p 4s ease-in-out infinite; }
        .ov3003 .part:nth-child(2) { animation-delay: 1.3s; }
        .ov3003 .ch { padding: 0 2px; }
        .ov3003 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3003-p { 0%, 100% { border-color: var(--border) } 50% { border-color: var(--primary) } }
        @media (prefers-reduced-motion: reduce) { .ov3003 * { animation: none !important } }
      `}</style>
      <div className="row">
        {parts.map((p, i) => <div key={i} className="part">{p.split('').map((c, j) => <span key={j} className="ch">{c}</span>)}</div>)}
      </div>
      <div className="info">each part keeps at most k distinct letters; one change may help</div>
    </div>
  )
}
