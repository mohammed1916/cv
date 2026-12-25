export default function OverviewVisual() {
  return (
    <figure className="ov834" aria-label="Sum of distances in tree">
      <style>{`
        .ov834 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov834 figcaption { font-weight: 600; color: var(--text); }
        .ov834-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov834-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov834-glow 2.4s ease-in-out infinite; }
        .ov834-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov834-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov834-pulse 2.4s ease-in-out infinite; }
        .ov834-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov834-arrow { color: var(--text-dim); animation: ov834-nudge 1.2s ease-in-out infinite; }
        .ov834-stage { display: flex; justify-content: center; }
        .ov834-svg { width: min(260px, 100%); height: auto; }
        .ov834-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov834-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov834-pulse 2.4s ease-in-out infinite; }
        .ov834-cell { fill: var(--surface2); stroke: var(--border); animation: ov834-fill 2.4s ease-in-out infinite; }
        .ov834-dot { fill: var(--primary); }
        @keyframes ov834-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov834-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov834-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov834-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov834 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Sum of distances in tree"}</figcaption>
      <div className="ov834-row" aria-label="Input">{["tree of nodes"].map((t, i) => (<span key={i} className="ov834-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      <div className="ov834-stage">
        <svg viewBox="0 0 200 90" className="ov834-svg" role="img" aria-hidden="true">
        <line x1="100" y1="12" x2="55" y2="45" className="ov834-edge" /><line x1="100" y1="12" x2="145" y2="45" className="ov834-edge" />
        <line x1="55" y1="45" x2="30" y2="78" className="ov834-edge" /><line x1="55" y1="45" x2="80" y2="78" className="ov834-edge" />
        <line x1="145" y1="45" x2="120" y2="78" className="ov834-edge" /><line x1="145" y1="45" x2="170" y2="78" className="ov834-edge" />
        {[[100,12],[55,45],[145,45],[30,78],[80,78],[120,78],[170,78]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="8" className="ov834-node" style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
      </svg>
      </div>
      <div className="ov834-flow">
        <span className="ov834-step">{"Reuse subtree counts"}</span>
        <span className="ov834-arrow" aria-hidden="true">→</span>
        <span className="ov834-goal">{"Distance sums"}</span>
      </div>
    </figure>
  )
}
