export default function OverviewVisual() {
  return (
    <figure className="ov717" aria-label="One-bit character check">
      <style>{`
        .ov717 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov717 figcaption { font-weight: 600; color: var(--text); }
        .ov717-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov717-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov717-glow 2.4s ease-in-out infinite; }
        .ov717-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov717-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov717-pulse 2.4s ease-in-out infinite; }
        .ov717-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov717-arrow { color: var(--text-dim); animation: ov717-nudge 1.2s ease-in-out infinite; }
        .ov717-stage { display: flex; justify-content: center; }
        .ov717-svg { width: min(260px, 100%); height: auto; }
        .ov717-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov717-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov717-pulse 2.4s ease-in-out infinite; }
        .ov717-cell { fill: var(--surface2); stroke: var(--border); animation: ov717-fill 2.4s ease-in-out infinite; }
        .ov717-dot { fill: var(--primary); }
        @keyframes ov717-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov717-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov717-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov717-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov717 * { animation: none !important; } }
      `}</style>
      <figcaption>{"One-bit character check"}</figcaption>
      <div className="ov717-row" aria-label="Input">{["1", "0", "0", "1", "1", "0"].map((t, i) => (<span key={i} className="ov717-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov717-flow">
        <span className="ov717-step">{"Read bits in pairs"}</span>
        <span className="ov717-arrow" aria-hidden="true">→</span>
        <span className="ov717-goal">{"Ends in one-bit?"}</span>
      </div>
    </figure>
  )
}
