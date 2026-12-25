export default function OverviewVisual() {
  return (
    <figure className="ov804" aria-label="Unique Morse words">
      <style>{`
        .ov804 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov804 figcaption { font-weight: 600; color: var(--text); }
        .ov804-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov804-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov804-glow 2.4s ease-in-out infinite; }
        .ov804-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov804-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov804-pulse 2.4s ease-in-out infinite; }
        .ov804-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov804-arrow { color: var(--text-dim); animation: ov804-nudge 1.2s ease-in-out infinite; }
        .ov804-stage { display: flex; justify-content: center; }
        .ov804-svg { width: min(260px, 100%); height: auto; }
        .ov804-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov804-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov804-pulse 2.4s ease-in-out infinite; }
        .ov804-cell { fill: var(--surface2); stroke: var(--border); animation: ov804-fill 2.4s ease-in-out infinite; }
        .ov804-dot { fill: var(--primary); }
        @keyframes ov804-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov804-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov804-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov804-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov804 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Unique Morse words"}</figcaption>
      <div className="ov804-row" aria-label="Input">{["gin", "zen"].map((t, i) => (<span key={i} className="ov804-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov804-flow">
        <span className="ov804-step">{"Map letters to codes"}</span>
        <span className="ov804-arrow" aria-hidden="true">→</span>
        <span className="ov804-goal">{"Unique count"}</span>
      </div>
    </figure>
  )
}
