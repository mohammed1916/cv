export default function OverviewVisual() {
  return (
    <figure className="ov793" aria-label="Trailing zeros count">
      <style>{`
        .ov793 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov793 figcaption { font-weight: 600; color: var(--text); }
        .ov793-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov793-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov793-glow 2.4s ease-in-out infinite; }
        .ov793-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov793-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov793-pulse 2.4s ease-in-out infinite; }
        .ov793-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov793-arrow { color: var(--text-dim); animation: ov793-nudge 1.2s ease-in-out infinite; }
        .ov793-stage { display: flex; justify-content: center; }
        .ov793-svg { width: min(260px, 100%); height: auto; }
        .ov793-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov793-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov793-pulse 2.4s ease-in-out infinite; }
        .ov793-cell { fill: var(--surface2); stroke: var(--border); animation: ov793-fill 2.4s ease-in-out infinite; }
        .ov793-dot { fill: var(--primary); }
        @keyframes ov793-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov793-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov793-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov793-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov793 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Trailing zeros count"}</figcaption>
      <div className="ov793-row" aria-label="Input">{["k zeros"].map((t, i) => (<span key={i} className="ov793-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov793-flow">
        <span className="ov793-step">{"Count factors of five"}</span>
        <span className="ov793-arrow" aria-hidden="true">→</span>
        <span className="ov793-goal">{"Count x"}</span>
      </div>
    </figure>
  )
}
