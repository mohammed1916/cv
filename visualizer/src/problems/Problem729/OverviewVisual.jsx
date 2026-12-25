export default function OverviewVisual() {
  return (
    <figure className="ov729" aria-label="Booking with no overlap">
      <style>{`
        .ov729 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov729 figcaption { font-weight: 600; color: var(--text); }
        .ov729-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov729-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov729-glow 2.4s ease-in-out infinite; }
        .ov729-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov729-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov729-pulse 2.4s ease-in-out infinite; }
        .ov729-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov729-arrow { color: var(--text-dim); animation: ov729-nudge 1.2s ease-in-out infinite; }
        .ov729-stage { display: flex; justify-content: center; }
        .ov729-svg { width: min(260px, 100%); height: auto; }
        .ov729-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov729-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov729-pulse 2.4s ease-in-out infinite; }
        .ov729-cell { fill: var(--surface2); stroke: var(--border); animation: ov729-fill 2.4s ease-in-out infinite; }
        .ov729-dot { fill: var(--primary); }
        @keyframes ov729-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov729-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov729-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov729-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov729 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Booking with no overlap"}</figcaption>
      <div className="ov729-row" aria-label="Input">{["[10", "20) new"].map((t, i) => (<span key={i} className="ov729-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov729-flow">
        <span className="ov729-step">{"Compare to existing"}</span>
        <span className="ov729-arrow" aria-hidden="true">→</span>
        <span className="ov729-goal">{"Accept or reject"}</span>
      </div>
    </figure>
  )
}
