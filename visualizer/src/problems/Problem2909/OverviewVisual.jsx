export default function OverviewVisual() {
  const vals = [4, 1, 7, 2, 5]
  const picks = [1, 2, 4]
  return (
    <div className="ov2909" role="img" aria-label="Three picked positions form a peak shape, and the sum of their values is what gets minimised">
      <style>{`
        .ov2909 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2909 .row { display: flex; gap: 8px; }
        .ov2909 .c { width: 40px; text-align: center; padding: 8px 0; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov2909 .pk { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov2909-hi 3.2s ease-in-out infinite; }
        .ov2909 svg path { stroke: var(--primary); fill: none; stroke-width: 2; stroke-dasharray: 160; animation: ov2909-draw 3.2s ease-in-out infinite; }
        .ov2909 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2909-hi { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @keyframes ov2909-draw { 0%, 20% { stroke-dashoffset: 160 } 60%, 100% { stroke-dashoffset: 0 } }
        @media (prefers-reduced-motion: reduce) { .ov2909 * { animation: none !important } .ov2909 svg path { stroke-dashoffset: 0 } }
      `}</style>
      <svg width="250" height="60" viewBox="0 0 250 60" aria-hidden="true">
        <path d="M 60 50 Q 100 -10 130 50 T 190 50" />
      </svg>
      <div className="row">
        {vals.map((v, i) => <div key={i} className={`c ${picks.includes(i) ? 'pk' : ''}`}>{v}</div>)}
      </div>
      <div className="info">smallest total among valid peak triplets</div>
    </div>
  )
}
