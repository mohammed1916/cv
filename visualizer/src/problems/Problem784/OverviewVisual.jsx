export default function OverviewVisual() {
  return (
    <figure className="ov784" aria-label="Letter case permutations">
      <style>{`
        .ov784 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov784 figcaption { font-weight: 600; color: var(--text); }
        .ov784-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov784-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov784-glow 2.4s ease-in-out infinite; }
        .ov784-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov784-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov784-pulse 2.4s ease-in-out infinite; }
        .ov784-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov784-arrow { color: var(--text-dim); animation: ov784-nudge 1.2s ease-in-out infinite; }
        .ov784-stage { display: flex; justify-content: center; }
        .ov784-svg { width: min(260px, 100%); height: auto; }
        .ov784-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov784-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov784-pulse 2.4s ease-in-out infinite; }
        .ov784-cell { fill: var(--surface2); stroke: var(--border); animation: ov784-fill 2.4s ease-in-out infinite; }
        .ov784-dot { fill: var(--primary); }
        @keyframes ov784-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov784-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov784-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov784-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov784 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Letter case permutations"}</figcaption>
      <div className="ov784-row" aria-label="Input">{["a1b2"].map((t, i) => (<span key={i} className="ov784-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov784-flow">
        <span className="ov784-step">{"Flip each letter"}</span>
        <span className="ov784-arrow" aria-hidden="true">→</span>
        <span className="ov784-goal">{"All strings"}</span>
      </div>
    </figure>
  )
}
