export default function OverviewVisual() {
  return (
    <figure className="ov683" aria-label="Bulbs with k dark between">
      <style>{`
        .ov683 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov683 figcaption { font-weight: 600; color: var(--text); }
        .ov683-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov683-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov683-glow 2.4s ease-in-out infinite; }
        .ov683-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov683-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov683-pulse 2.4s ease-in-out infinite; }
        .ov683-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov683-arrow { color: var(--text-dim); animation: ov683-nudge 1.2s ease-in-out infinite; }
        .ov683-stage { display: flex; justify-content: center; }
        .ov683-svg { width: min(260px, 100%); height: auto; }
        .ov683-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov683-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov683-pulse 2.4s ease-in-out infinite; }
        .ov683-cell { fill: var(--surface2); stroke: var(--border); animation: ov683-fill 2.4s ease-in-out infinite; }
        .ov683-dot { fill: var(--primary); }
        @keyframes ov683-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov683-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov683-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov683-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov683 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Bulbs with k dark between"}</figcaption>
      <div className="ov683-row" aria-label="Input">{["bulb days"].map((t, i) => (<span key={i} className="ov683-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov683-flow">
        <span className="ov683-step">{"Track pairs of lit bulbs"}</span>
        <span className="ov683-arrow" aria-hidden="true">→</span>
        <span className="ov683-goal">{"First day"}</span>
      </div>
    </figure>
  )
}
