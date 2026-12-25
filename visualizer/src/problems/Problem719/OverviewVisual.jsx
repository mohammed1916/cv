export default function OverviewVisual() {
  return (
    <figure className="ov719" aria-label="Kth smallest pair distance">
      <style>{`
        .ov719 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov719 figcaption { font-weight: 600; color: var(--text); }
        .ov719-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov719-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov719-glow 2.4s ease-in-out infinite; }
        .ov719-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov719-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov719-pulse 2.4s ease-in-out infinite; }
        .ov719-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov719-arrow { color: var(--text-dim); animation: ov719-nudge 1.2s ease-in-out infinite; }
        .ov719-stage { display: flex; justify-content: center; }
        .ov719-svg { width: min(260px, 100%); height: auto; }
        .ov719-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov719-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov719-pulse 2.4s ease-in-out infinite; }
        .ov719-cell { fill: var(--surface2); stroke: var(--border); animation: ov719-fill 2.4s ease-in-out infinite; }
        .ov719-dot { fill: var(--primary); }
        @keyframes ov719-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov719-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov719-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov719-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov719 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Kth smallest pair distance"}</figcaption>
      <div className="ov719-row" aria-label="Input">{["1", "3", "4", "7"].map((t, i) => (<span key={i} className="ov719-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov719-flow">
        <span className="ov719-step">{"Count pairs under mid"}</span>
        <span className="ov719-arrow" aria-hidden="true">→</span>
        <span className="ov719-goal">{"kth distance"}</span>
      </div>
    </figure>
  )
}
