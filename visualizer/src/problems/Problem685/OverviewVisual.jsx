export default function OverviewVisual() {
  return (
    <figure className="ov685" aria-label="Remove edge to make rooted tree">
      <style>{`
        .ov685 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov685 figcaption { font-weight: 600; color: var(--text); }
        .ov685-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov685-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov685-glow 2.4s ease-in-out infinite; }
        .ov685-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov685-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov685-pulse 2.4s ease-in-out infinite; }
        .ov685-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov685-arrow { color: var(--text-dim); animation: ov685-nudge 1.2s ease-in-out infinite; }
        .ov685-stage { display: flex; justify-content: center; }
        .ov685-svg { width: min(260px, 100%); height: auto; }
        .ov685-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov685-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov685-pulse 2.4s ease-in-out infinite; }
        .ov685-cell { fill: var(--surface2); stroke: var(--border); animation: ov685-fill 2.4s ease-in-out infinite; }
        .ov685-dot { fill: var(--primary); }
        @keyframes ov685-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov685-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov685-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov685-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov685 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Remove edge to make rooted tree"}</figcaption>
      <div className="ov685-row" aria-label="Input">{["directed graph"].map((t, i) => (<span key={i} className="ov685-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      <div className="ov685-stage">
        <svg viewBox="0 0 160 90" className="ov685-svg" role="img" aria-hidden="true">
        <line x1="25" y1="20" x2="135" y2="20" className="ov685-edge" /><line x1="25" y1="20" x2="80" y2="70" className="ov685-edge" />
        <line x1="135" y1="20" x2="80" y2="70" className="ov685-edge" /><line x1="80" y1="70" x2="135" y2="20" className="ov685-edge" />
        {[[25,20],[135,20],[80,70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" className="ov685-node" style={{ animationDelay: `${i * 0.6}s` }} />)}
        <circle r="4" className="ov685-dot"><animateMotion dur="3s" repeatCount="indefinite" path="M25,20 L135,20 L80,70 L25,20" /></circle>
      </svg>
      </div>
      <div className="ov685-flow">
        <span className="ov685-step">{"Check each node's parent"}</span>
        <span className="ov685-arrow" aria-hidden="true">→</span>
        <span className="ov685-goal">{"Edge to drop"}</span>
      </div>
    </figure>
  )
}
