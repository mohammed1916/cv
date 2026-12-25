export default function OverviewVisual() {
  return (
    <figure className="ov731" aria-label="Booking triple overlap">
      <style>{`
        .ov731 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov731 figcaption { font-weight: 600; color: var(--text); }
        .ov731-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov731-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov731-glow 2.4s ease-in-out infinite; }
        .ov731-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov731-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov731-pulse 2.4s ease-in-out infinite; }
        .ov731-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov731-arrow { color: var(--text-dim); animation: ov731-nudge 1.2s ease-in-out infinite; }
        .ov731-stage { display: flex; justify-content: center; }
        .ov731-svg { width: min(260px, 100%); height: auto; }
        .ov731-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov731-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov731-pulse 2.4s ease-in-out infinite; }
        .ov731-cell { fill: var(--surface2); stroke: var(--border); animation: ov731-fill 2.4s ease-in-out infinite; }
        .ov731-dot { fill: var(--primary); }
        @keyframes ov731-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov731-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov731-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov731-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov731 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Booking triple overlap"}</figcaption>
      <div className="ov731-row" aria-label="Input">{["bookings as ranges"].map((t, i) => (<span key={i} className="ov731-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov731-flow">
        <span className="ov731-step">{"Count coverage at points"}</span>
        <span className="ov731-arrow" aria-hidden="true">→</span>
        <span className="ov731-goal">{"Accept or reject"}</span>
      </div>
    </figure>
  )
}
