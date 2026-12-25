export default function OverviewVisual() {
  return (
    <figure className="ov837" aria-label="New 21 game probability">
      <style>{`
        .ov837 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov837 figcaption { font-weight: 600; color: var(--text); }
        .ov837-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov837-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov837-glow 2.4s ease-in-out infinite; }
        .ov837-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov837-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov837-pulse 2.4s ease-in-out infinite; }
        .ov837-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov837-arrow { color: var(--text-dim); animation: ov837-nudge 1.2s ease-in-out infinite; }
        .ov837-stage { display: flex; justify-content: center; }
        .ov837-svg { width: min(260px, 100%); height: auto; }
        .ov837-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov837-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov837-pulse 2.4s ease-in-out infinite; }
        .ov837-cell { fill: var(--surface2); stroke: var(--border); animation: ov837-fill 2.4s ease-in-out infinite; }
        .ov837-dot { fill: var(--primary); }
        @keyframes ov837-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov837-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov837-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov837-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov837 * { animation: none !important; } }
      `}</style>
      <figcaption>{"New 21 game probability"}</figcaption>
      <div className="ov837-row" aria-label="Input">{["k", "maxPts"].map((t, i) => (<span key={i} className="ov837-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov837-flow">
        <span className="ov837-step">{"Draw until k"}</span>
        <span className="ov837-arrow" aria-hidden="true">→</span>
        <span className="ov837-goal">{"Probability"}</span>
      </div>
    </figure>
  )
}
