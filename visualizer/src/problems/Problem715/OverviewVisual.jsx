export default function OverviewVisual() {
  return (
    <figure className="ov715" aria-label="Range tracker add remove">
      <style>{`
        .ov715 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov715 figcaption { font-weight: 600; color: var(--text); }
        .ov715-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov715-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov715-glow 2.4s ease-in-out infinite; }
        .ov715-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov715-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov715-pulse 2.4s ease-in-out infinite; }
        .ov715-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov715-arrow { color: var(--text-dim); animation: ov715-nudge 1.2s ease-in-out infinite; }
        .ov715-stage { display: flex; justify-content: center; }
        .ov715-svg { width: min(260px, 100%); height: auto; }
        .ov715-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov715-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov715-pulse 2.4s ease-in-out infinite; }
        .ov715-cell { fill: var(--surface2); stroke: var(--border); animation: ov715-fill 2.4s ease-in-out infinite; }
        .ov715-dot { fill: var(--primary); }
        @keyframes ov715-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov715-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov715-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov715-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov715 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Range tracker add remove"}</figcaption>
      <div className="ov715-row" aria-label="Input">{["range [1", "5)"].map((t, i) => (<span key={i} className="ov715-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov715-flow">
        <span className="ov715-step">{"Merge touching ranges"}</span>
        <span className="ov715-arrow" aria-hidden="true">→</span>
        <span className="ov715-goal">{"Covered ranges"}</span>
      </div>
    </figure>
  )
}
