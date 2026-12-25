export default function OverviewVisual() {
  return (
    <figure className="ov828" aria-label="Unique character sum">
      <style>{`
        .ov828 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov828 figcaption { font-weight: 600; color: var(--text); }
        .ov828-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov828-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov828-glow 2.4s ease-in-out infinite; }
        .ov828-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov828-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov828-pulse 2.4s ease-in-out infinite; }
        .ov828-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov828-arrow { color: var(--text-dim); animation: ov828-nudge 1.2s ease-in-out infinite; }
        .ov828-stage { display: flex; justify-content: center; }
        .ov828-svg { width: min(260px, 100%); height: auto; }
        .ov828-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov828-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov828-pulse 2.4s ease-in-out infinite; }
        .ov828-cell { fill: var(--surface2); stroke: var(--border); animation: ov828-fill 2.4s ease-in-out infinite; }
        .ov828-dot { fill: var(--primary); }
        @keyframes ov828-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov828-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov828-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov828-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov828 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Unique character sum"}</figcaption>
      <div className="ov828-row" aria-label="Input">{["ABC substrings"].map((t, i) => (<span key={i} className="ov828-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov828-flow">
        <span className="ov828-step">{"Count single-occurrence"}</span>
        <span className="ov828-arrow" aria-hidden="true">→</span>
        <span className="ov828-goal">{"Total"}</span>
      </div>
    </figure>
  )
}
