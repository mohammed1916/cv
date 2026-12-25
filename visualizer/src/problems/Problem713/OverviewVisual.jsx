export default function OverviewVisual() {
  return (
    <figure className="ov713" aria-label="Count slices with product under k">
      <style>{`
        .ov713 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov713 figcaption { font-weight: 600; color: var(--text); }
        .ov713-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov713-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov713-glow 2.4s ease-in-out infinite; }
        .ov713-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov713-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov713-pulse 2.4s ease-in-out infinite; }
        .ov713-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov713-arrow { color: var(--text-dim); animation: ov713-nudge 1.2s ease-in-out infinite; }
        .ov713-stage { display: flex; justify-content: center; }
        .ov713-svg { width: min(260px, 100%); height: auto; }
        .ov713-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov713-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov713-pulse 2.4s ease-in-out infinite; }
        .ov713-cell { fill: var(--surface2); stroke: var(--border); animation: ov713-fill 2.4s ease-in-out infinite; }
        .ov713-dot { fill: var(--primary); }
        @keyframes ov713-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov713-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov713-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov713-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov713 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Count slices with product under k"}</figcaption>
      <div className="ov713-row" aria-label="Input">{["10", "5", "2", "6"].map((t, i) => (<span key={i} className="ov713-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov713-flow">
        <span className="ov713-step">{"Grow window by product"}</span>
        <span className="ov713-arrow" aria-hidden="true">→</span>
        <span className="ov713-goal">{"Slice count"}</span>
      </div>
    </figure>
  )
}
