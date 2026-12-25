export default function OverviewVisual() {
  return (
    <figure className="ov696" aria-label="Equal zero and one blocks">
      <style>{`
        .ov696 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov696 figcaption { font-weight: 600; color: var(--text); }
        .ov696-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov696-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov696-glow 2.4s ease-in-out infinite; }
        .ov696-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov696-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov696-pulse 2.4s ease-in-out infinite; }
        .ov696-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov696-arrow { color: var(--text-dim); animation: ov696-nudge 1.2s ease-in-out infinite; }
        .ov696-stage { display: flex; justify-content: center; }
        .ov696-svg { width: min(260px, 100%); height: auto; }
        .ov696-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov696-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov696-pulse 2.4s ease-in-out infinite; }
        .ov696-cell { fill: var(--surface2); stroke: var(--border); animation: ov696-fill 2.4s ease-in-out infinite; }
        .ov696-dot { fill: var(--primary); }
        @keyframes ov696-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov696-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov696-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov696-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov696 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Equal zero and one blocks"}</figcaption>
      <div className="ov696-row" aria-label="Input">{["0", "0", "1", "1", "0", "1"].map((t, i) => (<span key={i} className="ov696-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov696-flow">
        <span className="ov696-step">{"Count adjacent blocks"}</span>
        <span className="ov696-arrow" aria-hidden="true">→</span>
        <span className="ov696-goal">{"Count"}</span>
      </div>
    </figure>
  )
}
