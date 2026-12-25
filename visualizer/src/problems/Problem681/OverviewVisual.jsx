export default function OverviewVisual() {
  return (
    <figure className="ov681" aria-label="Next closest clock time">
      <style>{`
        .ov681 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov681 figcaption { font-weight: 600; color: var(--text); }
        .ov681-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov681-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov681-glow 2.4s ease-in-out infinite; }
        .ov681-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov681-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov681-pulse 2.4s ease-in-out infinite; }
        .ov681-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov681-arrow { color: var(--text-dim); animation: ov681-nudge 1.2s ease-in-out infinite; }
        .ov681-stage { display: flex; justify-content: center; }
        .ov681-svg { width: min(260px, 100%); height: auto; }
        .ov681-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov681-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov681-pulse 2.4s ease-in-out infinite; }
        .ov681-cell { fill: var(--surface2); stroke: var(--border); animation: ov681-fill 2.4s ease-in-out infinite; }
        .ov681-dot { fill: var(--primary); }
        @keyframes ov681-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov681-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov681-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov681-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov681 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Next closest clock time"}</figcaption>
      <div className="ov681-row" aria-label="Input">{["1", "9", "3", "4"].map((t, i) => (<span key={i} className="ov681-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov681-flow">
        <span className="ov681-step">{"Try digits in cycle order"}</span>
        <span className="ov681-arrow" aria-hidden="true">→</span>
        <span className="ov681-goal">{"Next time"}</span>
      </div>
    </figure>
  )
}
