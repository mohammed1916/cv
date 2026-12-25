export default function OverviewVisual() {
  return (
    <figure className="ov679" aria-label="Make 24 from four numbers">
      <style>{`
        .ov679 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov679 figcaption { font-weight: 600; color: var(--text); }
        .ov679-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov679-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov679-glow 2.4s ease-in-out infinite; }
        .ov679-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov679-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov679-pulse 2.4s ease-in-out infinite; }
        .ov679-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov679-arrow { color: var(--text-dim); animation: ov679-nudge 1.2s ease-in-out infinite; }
        .ov679-stage { display: flex; justify-content: center; }
        .ov679-svg { width: min(260px, 100%); height: auto; }
        .ov679-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov679-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov679-pulse 2.4s ease-in-out infinite; }
        .ov679-cell { fill: var(--surface2); stroke: var(--border); animation: ov679-fill 2.4s ease-in-out infinite; }
        .ov679-dot { fill: var(--primary); }
        @keyframes ov679-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov679-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov679-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov679-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov679 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Make 24 from four numbers"}</figcaption>
      <div className="ov679-row" aria-label="Input">{["4", "7", "8", "8"].map((t, i) => (<span key={i} className="ov679-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov679-flow">
        <span className="ov679-step">{"Combine pairs with 4 ops"}</span>
        <span className="ov679-arrow" aria-hidden="true">→</span>
        <span className="ov679-goal">{"Reach 24?"}</span>
      </div>
    </figure>
  )
}
