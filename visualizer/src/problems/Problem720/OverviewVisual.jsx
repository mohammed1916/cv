export default function OverviewVisual() {
  return (
    <figure className="ov720" aria-label="Longest buildable word">
      <style>{`
        .ov720 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov720 figcaption { font-weight: 600; color: var(--text); }
        .ov720-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov720-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov720-glow 2.4s ease-in-out infinite; }
        .ov720-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov720-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov720-pulse 2.4s ease-in-out infinite; }
        .ov720-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov720-arrow { color: var(--text-dim); animation: ov720-nudge 1.2s ease-in-out infinite; }
        .ov720-stage { display: flex; justify-content: center; }
        .ov720-svg { width: min(260px, 100%); height: auto; }
        .ov720-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov720-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov720-pulse 2.4s ease-in-out infinite; }
        .ov720-cell { fill: var(--surface2); stroke: var(--border); animation: ov720-fill 2.4s ease-in-out infinite; }
        .ov720-dot { fill: var(--primary); }
        @keyframes ov720-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov720-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov720-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov720-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov720 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Longest buildable word"}</figcaption>
      <div className="ov720-row" aria-label="Input">{["w", "wo", "wor", "worl"].map((t, i) => (<span key={i} className="ov720-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov720-flow">
        <span className="ov720-step">{"Grow one letter at a time"}</span>
        <span className="ov720-arrow" aria-hidden="true">→</span>
        <span className="ov720-goal">{"Longest word"}</span>
      </div>
    </figure>
  )
}
