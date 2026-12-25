export default function OverviewVisual() {
  return (
    <figure className="ov802" aria-label="Eventual safe nodes">
      <style>{`
        .ov802 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov802 figcaption { font-weight: 600; color: var(--text); }
        .ov802-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov802-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov802-glow 2.4s ease-in-out infinite; }
        .ov802-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov802-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov802-pulse 2.4s ease-in-out infinite; }
        .ov802-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov802-arrow { color: var(--text-dim); animation: ov802-nudge 1.2s ease-in-out infinite; }
        .ov802-stage { display: flex; justify-content: center; }
        .ov802-svg { width: min(260px, 100%); height: auto; }
        .ov802-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov802-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov802-pulse 2.4s ease-in-out infinite; }
        .ov802-cell { fill: var(--surface2); stroke: var(--border); animation: ov802-fill 2.4s ease-in-out infinite; }
        .ov802-dot { fill: var(--primary); }
        @keyframes ov802-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov802-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov802-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov802-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov802 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Eventual safe nodes"}</figcaption>
      <div className="ov802-row" aria-label="Input">{["directed graph"].map((t, i) => (<span key={i} className="ov802-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      <div className="ov802-stage">
        <svg viewBox="0 0 160 90" className="ov802-svg" role="img" aria-hidden="true">
        <line x1="25" y1="20" x2="135" y2="20" className="ov802-edge" /><line x1="25" y1="20" x2="80" y2="70" className="ov802-edge" />
        <line x1="135" y1="20" x2="80" y2="70" className="ov802-edge" /><line x1="80" y1="70" x2="135" y2="20" className="ov802-edge" />
        {[[25,20],[135,20],[80,70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" className="ov802-node" style={{ animationDelay: `${i * 0.6}s` }} />)}
        <circle r="4" className="ov802-dot"><animateMotion dur="3s" repeatCount="indefinite" path="M25,20 L135,20 L80,70 L25,20" /></circle>
      </svg>
      </div>
      <div className="ov802-flow">
        <span className="ov802-step">{"Remove dead ends"}</span>
        <span className="ov802-arrow" aria-hidden="true">→</span>
        <span className="ov802-goal">{"Safe nodes"}</span>
      </div>
    </figure>
  )
}
