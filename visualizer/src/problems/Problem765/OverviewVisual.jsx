export default function OverviewVisual() {
  return (
    <figure className="ov765" aria-label="Couples seating swaps">
      <style>{`
        .ov765 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov765 figcaption { font-weight: 600; color: var(--text); }
        .ov765-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov765-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov765-glow 2.4s ease-in-out infinite; }
        .ov765-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov765-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov765-pulse 2.4s ease-in-out infinite; }
        .ov765-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov765-arrow { color: var(--text-dim); animation: ov765-nudge 1.2s ease-in-out infinite; }
        .ov765-stage { display: flex; justify-content: center; }
        .ov765-svg { width: min(260px, 100%); height: auto; }
        .ov765-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov765-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov765-pulse 2.4s ease-in-out infinite; }
        .ov765-cell { fill: var(--surface2); stroke: var(--border); animation: ov765-fill 2.4s ease-in-out infinite; }
        .ov765-dot { fill: var(--primary); }
        @keyframes ov765-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov765-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov765-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov765-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov765 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Couples seating swaps"}</figcaption>
      <div className="ov765-row" aria-label="Input">{["couples in row"].map((t, i) => (<span key={i} className="ov765-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov765-flow">
        <span className="ov765-step">{"Swap partners"}</span>
        <span className="ov765-arrow" aria-hidden="true">→</span>
        <span className="ov765-goal">{"Fewest swaps"}</span>
      </div>
    </figure>
  )
}
