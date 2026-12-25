export default function OverviewVisual() {
  return (
    <figure className="ov791" aria-label="Custom string sort">
      <style>{`
        .ov791 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov791 figcaption { font-weight: 600; color: var(--text); }
        .ov791-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov791-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov791-glow 2.4s ease-in-out infinite; }
        .ov791-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov791-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov791-pulse 2.4s ease-in-out infinite; }
        .ov791-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov791-arrow { color: var(--text-dim); animation: ov791-nudge 1.2s ease-in-out infinite; }
        .ov791-stage { display: flex; justify-content: center; }
        .ov791-svg { width: min(260px, 100%); height: auto; }
        .ov791-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov791-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov791-pulse 2.4s ease-in-out infinite; }
        .ov791-cell { fill: var(--surface2); stroke: var(--border); animation: ov791-fill 2.4s ease-in-out infinite; }
        .ov791-dot { fill: var(--primary); }
        @keyframes ov791-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov791-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov791-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov791-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov791 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Custom string sort"}</figcaption>
      <div className="ov791-row" aria-label="Input">{["order cba", "abcd"].map((t, i) => (<span key={i} className="ov791-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov791-flow">
        <span className="ov791-step">{"Sort by custom rank"}</span>
        <span className="ov791-arrow" aria-hidden="true">→</span>
        <span className="ov791-goal">{"Reordered string"}</span>
      </div>
    </figure>
  )
}
