export default function OverviewVisual() {
  return (
    <figure className="ov708" aria-label="Insert into sorted circular list">
      <style>{`
        .ov708 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov708 figcaption { font-weight: 600; color: var(--text); }
        .ov708-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov708-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov708-glow 2.4s ease-in-out infinite; }
        .ov708-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov708-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov708-pulse 2.4s ease-in-out infinite; }
        .ov708-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov708-arrow { color: var(--text-dim); animation: ov708-nudge 1.2s ease-in-out infinite; }
        .ov708-stage { display: flex; justify-content: center; }
        .ov708-svg { width: min(260px, 100%); height: auto; }
        .ov708-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov708-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov708-pulse 2.4s ease-in-out infinite; }
        .ov708-cell { fill: var(--surface2); stroke: var(--border); animation: ov708-fill 2.4s ease-in-out infinite; }
        .ov708-dot { fill: var(--primary); }
        @keyframes ov708-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov708-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov708-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov708-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov708 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Insert into sorted circular list"}</figcaption>
      <div className="ov708-row" aria-label="Input">{["cycle of nodes"].map((t, i) => (<span key={i} className="ov708-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      <div className="ov708-stage">
        <svg viewBox="0 0 160 90" className="ov708-svg" role="img" aria-hidden="true">
        <line x1="25" y1="20" x2="135" y2="20" className="ov708-edge" /><line x1="25" y1="20" x2="80" y2="70" className="ov708-edge" />
        <line x1="135" y1="20" x2="80" y2="70" className="ov708-edge" /><line x1="80" y1="70" x2="135" y2="20" className="ov708-edge" />
        {[[25,20],[135,20],[80,70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" className="ov708-node" style={{ animationDelay: `${i * 0.6}s` }} />)}
        <circle r="4" className="ov708-dot"><animateMotion dur="3s" repeatCount="indefinite" path="M25,20 L135,20 L80,70 L25,20" /></circle>
      </svg>
      </div>
      <div className="ov708-flow">
        <span className="ov708-step">{"Find sorted gap"}</span>
        <span className="ov708-arrow" aria-hidden="true">→</span>
        <span className="ov708-goal">{"New node placed"}</span>
      </div>
    </figure>
  )
}
