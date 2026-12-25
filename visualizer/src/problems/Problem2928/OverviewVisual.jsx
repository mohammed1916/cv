export default function OverviewVisual() {
  const n = 3
  return (
    <div className="ov2928" role="img" aria-label="Three nested loops try each candy count for each child and keep the valid splits">
      <style>{`
        .ov2928 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; font-family: monospace; }
        .ov2928 .loop { padding: 2px 0; animation: ov2928-lit 3s steps(3, end) infinite; }
        .ov2928 .l1 { animation-delay: 0s; }
        .ov2928 .l2 { animation-delay: 1s; }
        .ov2928 .l3 { animation-delay: 2s; }
        .ov2928 .hit { color: var(--primary); font-weight: 700; }
        .ov2928 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2928-lit { 0%, 100% { color: var(--text-dim) } 33% { color: var(--primary) } }
        @media (prefers-reduced-motion: reduce) { .ov2928 * { animation: none !important } }
      `}</style>
      <div className="loop l1">for a in 0..{n}:</div>
      <div className="loop l2" style={{ paddingLeft: 14 }}>for b in 0..{n}:</div>
      <div className="loop l3" style={{ paddingLeft: 28 }}>c = total − a − b  <span className="hit">keep if 0 ≤ c ≤ {n}</span></div>
      <div className="info">small input: brute force every split</div>
    </div>
  )
}
