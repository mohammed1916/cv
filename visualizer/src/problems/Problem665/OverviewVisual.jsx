export default function OverviewVisual() {
  return (
    <figure className="ov665" aria-label="One change makes sorted">
      <style>{`
        .ov665 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov665 figcaption { font-weight: 600; color: var(--text); }
        .ov665-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov665-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov665-glow 2.4s ease-in-out infinite; }
        .ov665-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov665-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov665-pulse 2.4s ease-in-out infinite; }
        .ov665-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov665-arrow { color: var(--text-dim); animation: ov665-nudge 1.2s ease-in-out infinite; }
        .ov665-stage { display: flex; justify-content: center; }
        .ov665-svg { width: min(260px, 100%); height: auto; }
        .ov665-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov665-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov665-pulse 2.4s ease-in-out infinite; }
        .ov665-cell { fill: var(--surface2); stroke: var(--border); animation: ov665-fill 2.4s ease-in-out infinite; }
        .ov665-dot { fill: var(--primary); }
        @keyframes ov665-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov665-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov665-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov665-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov665 * { animation: none !important; } }
      `}</style>
      <figcaption>{"One change makes sorted"}</figcaption>
      <div className="ov665-row" aria-label="Input">{["4", "2", "3"].map((t, i) => (<span key={i} className="ov665-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov665-flow">
        <span className="ov665-step">{"Check each adjacent pair"}</span>
        <span className="ov665-arrow" aria-hidden="true">→</span>
        <span className="ov665-goal">{"Possible?"}</span>
      </div>
    </figure>
  )
}
