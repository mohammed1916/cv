export default function OverviewVisual() {
  return (
    <figure className="ov805" aria-label="Equal average split">
      <style>{`
        .ov805 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov805 figcaption { font-weight: 600; color: var(--text); }
        .ov805-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov805-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov805-glow 2.4s ease-in-out infinite; }
        .ov805-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov805-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov805-pulse 2.4s ease-in-out infinite; }
        .ov805-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov805-arrow { color: var(--text-dim); animation: ov805-nudge 1.2s ease-in-out infinite; }
        .ov805-stage { display: flex; justify-content: center; }
        .ov805-svg { width: min(260px, 100%); height: auto; }
        .ov805-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov805-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov805-pulse 2.4s ease-in-out infinite; }
        .ov805-cell { fill: var(--surface2); stroke: var(--border); animation: ov805-fill 2.4s ease-in-out infinite; }
        .ov805-dot { fill: var(--primary); }
        @keyframes ov805-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov805-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov805-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov805-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov805 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Equal average split"}</figcaption>
      <div className="ov805-row" aria-label="Input">{["1", "2", "3", "4"].map((t, i) => (<span key={i} className="ov805-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov805-flow">
        <span className="ov805-step">{"Compare running sums"}</span>
        <span className="ov805-arrow" aria-hidden="true">→</span>
        <span className="ov805-goal">{"Yes or no"}</span>
      </div>
    </figure>
  )
}
