export default function OverviewVisual() {
  return (
    <figure className="ov753" aria-label="Shortest password superstring">
      <style>{`
        .ov753 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov753 figcaption { font-weight: 600; color: var(--text); }
        .ov753-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov753-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov753-glow 2.4s ease-in-out infinite; }
        .ov753-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov753-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov753-pulse 2.4s ease-in-out infinite; }
        .ov753-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov753-arrow { color: var(--text-dim); animation: ov753-nudge 1.2s ease-in-out infinite; }
        .ov753-stage { display: flex; justify-content: center; }
        .ov753-svg { width: min(260px, 100%); height: auto; }
        .ov753-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov753-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov753-pulse 2.4s ease-in-out infinite; }
        .ov753-cell { fill: var(--surface2); stroke: var(--border); animation: ov753-fill 2.4s ease-in-out infinite; }
        .ov753-dot { fill: var(--primary); }
        @keyframes ov753-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov753-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov753-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov753-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov753 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Shortest password superstring"}</figcaption>
      <div className="ov753-row" aria-label="Input">{["digits", "length 2"].map((t, i) => (<span key={i} className="ov753-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov753-flow">
        <span className="ov753-step">{"Overlap each password"}</span>
        <span className="ov753-arrow" aria-hidden="true">→</span>
        <span className="ov753-goal">{"Shortest string"}</span>
      </div>
    </figure>
  )
}
