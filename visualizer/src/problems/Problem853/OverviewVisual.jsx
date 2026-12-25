export default function OverviewVisual() {
  return (
    <figure className="ov853" aria-label="Car fleet count">
      <style>{`
        .ov853 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov853 figcaption { font-weight: 600; color: var(--text); }
        .ov853-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov853-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov853-glow 2.4s ease-in-out infinite; }
        .ov853-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov853-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov853-pulse 2.4s ease-in-out infinite; }
        .ov853-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov853-arrow { color: var(--text-dim); animation: ov853-nudge 1.2s ease-in-out infinite; }
        .ov853-stage { display: flex; justify-content: center; }
        .ov853-svg { width: min(260px, 100%); height: auto; }
        .ov853-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov853-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov853-pulse 2.4s ease-in-out infinite; }
        .ov853-cell { fill: var(--surface2); stroke: var(--border); animation: ov853-fill 2.4s ease-in-out infinite; }
        .ov853-dot { fill: var(--primary); }
        @keyframes ov853-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov853-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov853-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov853-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov853 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Car fleet count"}</figcaption>
      <div className="ov853-row" aria-label="Input">{["positions", "speeds"].map((t, i) => (<span key={i} className="ov853-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov853-flow">
        <span className="ov853-step">{"Merge fleets arriving"}</span>
        <span className="ov853-arrow" aria-hidden="true">→</span>
        <span className="ov853-goal">{"Fleet count"}</span>
      </div>
    </figure>
  )
}
