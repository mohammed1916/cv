export default function OverviewVisual() {
  return (
    <figure className="ov816" aria-label="Ambiguous coordinates">
      <style>{`
        .ov816 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov816 figcaption { font-weight: 600; color: var(--text); }
        .ov816-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov816-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov816-glow 2.4s ease-in-out infinite; }
        .ov816-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov816-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov816-pulse 2.4s ease-in-out infinite; }
        .ov816-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov816-arrow { color: var(--text-dim); animation: ov816-nudge 1.2s ease-in-out infinite; }
        .ov816-stage { display: flex; justify-content: center; }
        .ov816-svg { width: min(260px, 100%); height: auto; }
        .ov816-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov816-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov816-pulse 2.4s ease-in-out infinite; }
        .ov816-cell { fill: var(--surface2); stroke: var(--border); animation: ov816-fill 2.4s ease-in-out infinite; }
        .ov816-dot { fill: var(--primary); }
        @keyframes ov816-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov816-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov816-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov816-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov816 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Ambiguous coordinates"}</figcaption>
      <div className="ov816-row" aria-label="Input">{["123", "commas"].map((t, i) => (<span key={i} className="ov816-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov816-flow">
        <span className="ov816-step">{"Place comma and parens"}</span>
        <span className="ov816-arrow" aria-hidden="true">→</span>
        <span className="ov816-goal">{"Valid pairs"}</span>
      </div>
    </figure>
  )
}
