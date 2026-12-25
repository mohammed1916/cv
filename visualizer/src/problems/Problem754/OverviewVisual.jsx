export default function OverviewVisual() {
  return (
    <figure className="ov754" aria-label="Reach target with steps">
      <style>{`
        .ov754 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov754 figcaption { font-weight: 600; color: var(--text); }
        .ov754-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov754-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov754-glow 2.4s ease-in-out infinite; }
        .ov754-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov754-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov754-pulse 2.4s ease-in-out infinite; }
        .ov754-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov754-arrow { color: var(--text-dim); animation: ov754-nudge 1.2s ease-in-out infinite; }
        .ov754-stage { display: flex; justify-content: center; }
        .ov754-svg { width: min(260px, 100%); height: auto; }
        .ov754-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov754-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov754-pulse 2.4s ease-in-out infinite; }
        .ov754-cell { fill: var(--surface2); stroke: var(--border); animation: ov754-fill 2.4s ease-in-out infinite; }
        .ov754-dot { fill: var(--primary); }
        @keyframes ov754-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov754-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov754-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov754-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov754 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Reach target with steps"}</figcaption>
      <div className="ov754-row" aria-label="Input">{["target 5"].map((t, i) => (<span key={i} className="ov754-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov754-flow">
        <span className="ov754-step">{"Increase step size"}</span>
        <span className="ov754-arrow" aria-hidden="true">→</span>
        <span className="ov754-goal">{"Fewest steps"}</span>
      </div>
    </figure>
  )
}
