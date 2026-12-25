export default function OverviewVisual() {
  return (
    <figure className="ov810" aria-label="Chalkboard XOR game">
      <style>{`
        .ov810 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov810 figcaption { font-weight: 600; color: var(--text); }
        .ov810-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov810-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov810-glow 2.4s ease-in-out infinite; }
        .ov810-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov810-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov810-pulse 2.4s ease-in-out infinite; }
        .ov810-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov810-arrow { color: var(--text-dim); animation: ov810-nudge 1.2s ease-in-out infinite; }
        .ov810-stage { display: flex; justify-content: center; }
        .ov810-svg { width: min(260px, 100%); height: auto; }
        .ov810-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov810-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov810-pulse 2.4s ease-in-out infinite; }
        .ov810-cell { fill: var(--surface2); stroke: var(--border); animation: ov810-fill 2.4s ease-in-out infinite; }
        .ov810-dot { fill: var(--primary); }
        @keyframes ov810-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov810-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov810-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov810-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov810 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Chalkboard XOR game"}</figcaption>
      <div className="ov810-row" aria-label="Input">{["numbers"].map((t, i) => (<span key={i} className="ov810-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov810-flow">
        <span className="ov810-step">{"Count moves"}</span>
        <span className="ov810-arrow" aria-hidden="true">→</span>
        <span className="ov810-goal">{"Win or lose"}</span>
      </div>
    </figure>
  )
}
