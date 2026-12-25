export default function OverviewVisual() {
  return (
    <figure className="ov781" aria-label="Rabbits in forest answers">
      <style>{`
        .ov781 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov781 figcaption { font-weight: 600; color: var(--text); }
        .ov781-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov781-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov781-glow 2.4s ease-in-out infinite; }
        .ov781-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov781-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov781-pulse 2.4s ease-in-out infinite; }
        .ov781-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov781-arrow { color: var(--text-dim); animation: ov781-nudge 1.2s ease-in-out infinite; }
        .ov781-stage { display: flex; justify-content: center; }
        .ov781-svg { width: min(260px, 100%); height: auto; }
        .ov781-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov781-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov781-pulse 2.4s ease-in-out infinite; }
        .ov781-cell { fill: var(--surface2); stroke: var(--border); animation: ov781-fill 2.4s ease-in-out infinite; }
        .ov781-dot { fill: var(--primary); }
        @keyframes ov781-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov781-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov781-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov781-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov781 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Rabbits in forest answers"}</figcaption>
      <div className="ov781-row" aria-label="Input">{["answers 1", "1", "2"].map((t, i) => (<span key={i} className="ov781-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov781-flow">
        <span className="ov781-step">{"Group by colour"}</span>
        <span className="ov781-arrow" aria-hidden="true">→</span>
        <span className="ov781-goal">{"Minimum rabbits"}</span>
      </div>
    </figure>
  )
}
