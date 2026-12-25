export default function OverviewVisual() {
  return (
    <figure className="ov757" aria-label="Stabbing points for intervals">
      <style>{`
        .ov757 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov757 figcaption { font-weight: 600; color: var(--text); }
        .ov757-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov757-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov757-glow 2.4s ease-in-out infinite; }
        .ov757-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov757-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov757-pulse 2.4s ease-in-out infinite; }
        .ov757-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov757-arrow { color: var(--text-dim); animation: ov757-nudge 1.2s ease-in-out infinite; }
        .ov757-stage { display: flex; justify-content: center; }
        .ov757-svg { width: min(260px, 100%); height: auto; }
        .ov757-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov757-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov757-pulse 2.4s ease-in-out infinite; }
        .ov757-cell { fill: var(--surface2); stroke: var(--border); animation: ov757-fill 2.4s ease-in-out infinite; }
        .ov757-dot { fill: var(--primary); }
        @keyframes ov757-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov757-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov757-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov757-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov757 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Stabbing points for intervals"}</figcaption>
      <div className="ov757-row" aria-label="Input">{["intervals sorted"].map((t, i) => (<span key={i} className="ov757-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov757-flow">
        <span className="ov757-step">{"Pick two ends"}</span>
        <span className="ov757-arrow" aria-hidden="true">→</span>
        <span className="ov757-goal">{"Min points"}</span>
      </div>
    </figure>
  )
}
