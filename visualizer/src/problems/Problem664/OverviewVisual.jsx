export default function OverviewVisual() {
  return (
    <figure className="ov664" aria-label="Fewest printer turns">
      <style>{`
        .ov664 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov664 figcaption { font-weight: 600; color: var(--text); }
        .ov664-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov664-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov664-glow 2.4s ease-in-out infinite; }
        .ov664-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov664-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov664-pulse 2.4s ease-in-out infinite; }
        .ov664-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov664-arrow { color: var(--text-dim); animation: ov664-nudge 1.2s ease-in-out infinite; }
        .ov664-stage { display: flex; justify-content: center; }
        .ov664-svg { width: min(260px, 100%); height: auto; }
        .ov664-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov664-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov664-pulse 2.4s ease-in-out infinite; }
        .ov664-cell { fill: var(--surface2); stroke: var(--border); animation: ov664-fill 2.4s ease-in-out infinite; }
        .ov664-dot { fill: var(--primary); }
        @keyframes ov664-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov664-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov664-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov664-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov664 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Fewest printer turns"}</figcaption>
      <div className="ov664-row" aria-label="Input">{["a", "b", "a", "c", "a"].map((t, i) => (<span key={i} className="ov664-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov664-flow">
        <span className="ov664-step">{"Paint spans over stripes"}</span>
        <span className="ov664-arrow" aria-hidden="true">→</span>
        <span className="ov664-goal">{"Minimum turns"}</span>
      </div>
    </figure>
  )
}
