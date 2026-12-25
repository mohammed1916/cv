export default function OverviewVisual() {
  return (
    <figure className="ov712" aria-label="Minimum delete ASCII sum">
      <style>{`
        .ov712 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov712 figcaption { font-weight: 600; color: var(--text); }
        .ov712-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov712-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov712-glow 2.4s ease-in-out infinite; }
        .ov712-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov712-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov712-pulse 2.4s ease-in-out infinite; }
        .ov712-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov712-arrow { color: var(--text-dim); animation: ov712-nudge 1.2s ease-in-out infinite; }
        .ov712-stage { display: flex; justify-content: center; }
        .ov712-svg { width: min(260px, 100%); height: auto; }
        .ov712-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov712-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov712-pulse 2.4s ease-in-out infinite; }
        .ov712-cell { fill: var(--surface2); stroke: var(--border); animation: ov712-fill 2.4s ease-in-out infinite; }
        .ov712-dot { fill: var(--primary); }
        @keyframes ov712-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov712-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov712-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov712-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov712 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Minimum delete ASCII sum"}</figcaption>
      <div className="ov712-row" aria-label="Input">{["s", "e", "a", "t"].map((t, i) => (<span key={i} className="ov712-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov712-flow">
        <span className="ov712-step">{"Align common letters"}</span>
        <span className="ov712-arrow" aria-hidden="true">→</span>
        <span className="ov712-goal">{"Lowest cost"}</span>
      </div>
    </figure>
  )
}
