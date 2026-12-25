export default function OverviewVisual() {
  return (
    <figure className="ov800" aria-label="Similar shorthand colour">
      <style>{`
        .ov800 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov800 figcaption { font-weight: 600; color: var(--text); }
        .ov800-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov800-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov800-glow 2.4s ease-in-out infinite; }
        .ov800-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov800-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov800-pulse 2.4s ease-in-out infinite; }
        .ov800-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov800-arrow { color: var(--text-dim); animation: ov800-nudge 1.2s ease-in-out infinite; }
        .ov800-stage { display: flex; justify-content: center; }
        .ov800-svg { width: min(260px, 100%); height: auto; }
        .ov800-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov800-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov800-pulse 2.4s ease-in-out infinite; }
        .ov800-cell { fill: var(--surface2); stroke: var(--border); animation: ov800-fill 2.4s ease-in-out infinite; }
        .ov800-dot { fill: var(--primary); }
        @keyframes ov800-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov800-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov800-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov800-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov800 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Similar shorthand colour"}</figcaption>
      <div className="ov800-row" aria-label="Input">{["#09f166"].map((t, i) => (<span key={i} className="ov800-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov800-flow">
        <span className="ov800-step">{"Pick nearest pair digits"}</span>
        <span className="ov800-arrow" aria-hidden="true">→</span>
        <span className="ov800-goal">{"Shorthand colour"}</span>
      </div>
    </figure>
  )
}
