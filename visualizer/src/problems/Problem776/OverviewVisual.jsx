export default function OverviewVisual() {
  return (
    <figure className="ov776" aria-label="Split BST by value">
      <style>{`
        .ov776 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov776 figcaption { font-weight: 600; color: var(--text); }
        .ov776-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov776-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov776-glow 2.4s ease-in-out infinite; }
        .ov776-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov776-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov776-pulse 2.4s ease-in-out infinite; }
        .ov776-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov776-arrow { color: var(--text-dim); animation: ov776-nudge 1.2s ease-in-out infinite; }
        .ov776-stage { display: flex; justify-content: center; }
        .ov776-svg { width: min(260px, 100%); height: auto; }
        .ov776-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov776-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov776-pulse 2.4s ease-in-out infinite; }
        .ov776-cell { fill: var(--surface2); stroke: var(--border); animation: ov776-fill 2.4s ease-in-out infinite; }
        .ov776-dot { fill: var(--primary); }
        @keyframes ov776-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov776-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov776-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov776-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov776 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Split BST by value"}</figcaption>
      <div className="ov776-row" aria-label="Input">{["BST", "target"].map((t, i) => (<span key={i} className="ov776-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      <div className="ov776-stage">
        <svg viewBox="0 0 200 90" className="ov776-svg" role="img" aria-hidden="true">
        <line x1="100" y1="12" x2="55" y2="45" className="ov776-edge" /><line x1="100" y1="12" x2="145" y2="45" className="ov776-edge" />
        <line x1="55" y1="45" x2="30" y2="78" className="ov776-edge" /><line x1="55" y1="45" x2="80" y2="78" className="ov776-edge" />
        <line x1="145" y1="45" x2="120" y2="78" className="ov776-edge" /><line x1="145" y1="45" x2="170" y2="78" className="ov776-edge" />
        {[[100,12],[55,45],[145,45],[30,78],[80,78],[120,78],[170,78]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="8" className="ov776-node" style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
      </svg>
      </div>
      <div className="ov776-flow">
        <span className="ov776-step">{"Cut subtrees"}</span>
        <span className="ov776-arrow" aria-hidden="true">→</span>
        <span className="ov776-goal">{"Two trees"}</span>
      </div>
    </figure>
  )
}
