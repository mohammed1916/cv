export default function OverviewVisual() {
  return (
    <figure className="ov652" aria-label="Find one root per duplicate shape">
      <style>{`
        .ov652 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov652 figcaption { font-weight: 600; color: var(--text); }
        .ov652-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov652-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov652-glow 2.4s ease-in-out infinite; }
        .ov652-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov652-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov652-pulse 2.4s ease-in-out infinite; }
        .ov652-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov652-arrow { color: var(--text-dim); animation: ov652-nudge 1.2s ease-in-out infinite; }
        .ov652-stage { display: flex; justify-content: center; }
        .ov652-svg { width: min(260px, 100%); height: auto; }
        .ov652-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov652-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov652-pulse 2.4s ease-in-out infinite; }
        .ov652-cell { fill: var(--surface2); stroke: var(--border); animation: ov652-fill 2.4s ease-in-out infinite; }
        .ov652-dot { fill: var(--primary); }
        @keyframes ov652-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov652-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov652-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov652-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov652 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Find one root per duplicate shape"}</figcaption>
      <div className="ov652-row" aria-label="Input">{["tree of subtrees"].map((t, i) => (<span key={i} className="ov652-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      <div className="ov652-stage">
        <svg viewBox="0 0 200 90" className="ov652-svg" role="img" aria-hidden="true">
        <line x1="100" y1="12" x2="55" y2="45" className="ov652-edge" /><line x1="100" y1="12" x2="145" y2="45" className="ov652-edge" />
        <line x1="55" y1="45" x2="30" y2="78" className="ov652-edge" /><line x1="55" y1="45" x2="80" y2="78" className="ov652-edge" />
        <line x1="145" y1="45" x2="120" y2="78" className="ov652-edge" /><line x1="145" y1="45" x2="170" y2="78" className="ov652-edge" />
        {[[100,12],[55,45],[145,45],[30,78],[80,78],[120,78],[170,78]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="8" className="ov652-node" style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
      </svg>
      </div>
      <div className="ov652-flow">
        <span className="ov652-step">{"Compare subtree shapes"}</span>
        <span className="ov652-arrow" aria-hidden="true">→</span>
        <span className="ov652-goal">{"One root per repeat"}</span>
      </div>
    </figure>
  )
}
