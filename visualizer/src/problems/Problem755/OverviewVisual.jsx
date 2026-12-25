export default function OverviewVisual() {
  return (
    <figure className="ov755" aria-label="Pour water on terrain">
      <style>{`
        .ov755 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov755 figcaption { font-weight: 600; color: var(--text); }
        .ov755-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov755-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov755-glow 2.4s ease-in-out infinite; }
        .ov755-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov755-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov755-pulse 2.4s ease-in-out infinite; }
        .ov755-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov755-arrow { color: var(--text-dim); animation: ov755-nudge 1.2s ease-in-out infinite; }
        .ov755-stage { display: flex; justify-content: center; }
        .ov755-svg { width: min(260px, 100%); height: auto; }
        .ov755-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov755-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov755-pulse 2.4s ease-in-out infinite; }
        .ov755-cell { fill: var(--surface2); stroke: var(--border); animation: ov755-fill 2.4s ease-in-out infinite; }
        .ov755-dot { fill: var(--primary); }
        @keyframes ov755-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov755-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov755-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov755-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov755 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Pour water on terrain"}</figcaption>
      <div className="ov755-row" aria-label="Input">{["heights", "drops"].map((t, i) => (<span key={i} className="ov755-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov755-flow">
        <span className="ov755-step">{"Flow to lowest side"}</span>
        <span className="ov755-arrow" aria-hidden="true">→</span>
        <span className="ov755-goal">{"Final heights"}</span>
      </div>
    </figure>
  )
}
