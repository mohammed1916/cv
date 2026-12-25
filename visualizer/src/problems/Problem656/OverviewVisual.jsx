export default function OverviewVisual() {
  return (
    <figure className="ov656" aria-label="Cheapest jump path">
      <style>{`
        .ov656 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov656 figcaption { font-weight: 600; color: var(--text); }
        .ov656-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov656-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov656-glow 2.4s ease-in-out infinite; }
        .ov656-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov656-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov656-pulse 2.4s ease-in-out infinite; }
        .ov656-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov656-arrow { color: var(--text-dim); animation: ov656-nudge 1.2s ease-in-out infinite; }
        .ov656-stage { display: flex; justify-content: center; }
        .ov656-svg { width: min(260px, 100%); height: auto; }
        .ov656-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov656-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov656-pulse 2.4s ease-in-out infinite; }
        .ov656-cell { fill: var(--surface2); stroke: var(--border); animation: ov656-fill 2.4s ease-in-out infinite; }
        .ov656-dot { fill: var(--primary); }
        @keyframes ov656-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov656-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov656-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov656-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov656 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Cheapest jump path"}</figcaption>
      <div className="ov656-row" aria-label="Input">{["0", "4", "2", "7", "1"].map((t, i) => (<span key={i} className="ov656-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov656-flow">
        <span className="ov656-step">{"Jump up to k ahead"}</span>
        <span className="ov656-arrow" aria-hidden="true">→</span>
        <span className="ov656-goal">{"Min cost path"}</span>
      </div>
    </figure>
  )
}
