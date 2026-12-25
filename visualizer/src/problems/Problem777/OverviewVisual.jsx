export default function OverviewVisual() {
  return (
    <figure className="ov777" aria-label="Swap LR to match">
      <style>{`
        .ov777 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov777 figcaption { font-weight: 600; color: var(--text); }
        .ov777-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov777-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov777-glow 2.4s ease-in-out infinite; }
        .ov777-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov777-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov777-pulse 2.4s ease-in-out infinite; }
        .ov777-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov777-arrow { color: var(--text-dim); animation: ov777-nudge 1.2s ease-in-out infinite; }
        .ov777-stage { display: flex; justify-content: center; }
        .ov777-svg { width: min(260px, 100%); height: auto; }
        .ov777-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov777-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov777-pulse 2.4s ease-in-out infinite; }
        .ov777-cell { fill: var(--surface2); stroke: var(--border); animation: ov777-fill 2.4s ease-in-out infinite; }
        .ov777-dot { fill: var(--primary); }
        @keyframes ov777-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov777-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov777-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov777-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov777 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Swap LR to match"}</figcaption>
      <div className="ov777-row" aria-label="Input">{["R", "L", "R", "L"].map((t, i) => (<span key={i} className="ov777-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov777-flow">
        <span className="ov777-step">{"Move L left and R right"}</span>
        <span className="ov777-arrow" aria-hidden="true">→</span>
        <span className="ov777-goal">{"Reachable?"}</span>
      </div>
    </figure>
  )
}
