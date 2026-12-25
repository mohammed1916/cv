export default function OverviewVisual() {
  return (
    <figure className="ov699" aria-label="Falling squares stack height">
      <style>{`
        .ov699 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov699 figcaption { font-weight: 600; color: var(--text); }
        .ov699-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov699-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov699-glow 2.4s ease-in-out infinite; }
        .ov699-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov699-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov699-pulse 2.4s ease-in-out infinite; }
        .ov699-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov699-arrow { color: var(--text-dim); animation: ov699-nudge 1.2s ease-in-out infinite; }
        .ov699-stage { display: flex; justify-content: center; }
        .ov699-svg { width: min(260px, 100%); height: auto; }
        .ov699-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov699-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov699-pulse 2.4s ease-in-out infinite; }
        .ov699-cell { fill: var(--surface2); stroke: var(--border); animation: ov699-fill 2.4s ease-in-out infinite; }
        .ov699-dot { fill: var(--primary); }
        @keyframes ov699-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov699-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov699-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov699-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov699 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Falling squares stack height"}</figcaption>
      <div className="ov699-row" aria-label="Input">{["squares drop"].map((t, i) => (<span key={i} className="ov699-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov699-flow">
        <span className="ov699-step">{"Drop and rest on top"}</span>
        <span className="ov699-arrow" aria-hidden="true">→</span>
        <span className="ov699-goal">{"Tallest stack"}</span>
      </div>
    </figure>
  )
}
