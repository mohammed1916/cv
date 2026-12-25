export default function OverviewVisual() {
  return (
    <figure className="ov770" aria-label="Simplify polynomial expression">
      <style>{`
        .ov770 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov770 figcaption { font-weight: 600; color: var(--text); }
        .ov770-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov770-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov770-glow 2.4s ease-in-out infinite; }
        .ov770-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov770-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov770-pulse 2.4s ease-in-out infinite; }
        .ov770-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov770-arrow { color: var(--text-dim); animation: ov770-nudge 1.2s ease-in-out infinite; }
        .ov770-stage { display: flex; justify-content: center; }
        .ov770-svg { width: min(260px, 100%); height: auto; }
        .ov770-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov770-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov770-pulse 2.4s ease-in-out infinite; }
        .ov770-cell { fill: var(--surface2); stroke: var(--border); animation: ov770-fill 2.4s ease-in-out infinite; }
        .ov770-dot { fill: var(--primary); }
        @keyframes ov770-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov770-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov770-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov770-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov770 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Simplify polynomial expression"}</figcaption>
      <div className="ov770-row" aria-label="Input">{["(x+1)(x-1)"].map((t, i) => (<span key={i} className="ov770-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov770-flow">
        <span className="ov770-step">{"Expand and combine"}</span>
        <span className="ov770-arrow" aria-hidden="true">→</span>
        <span className="ov770-goal">{"Polynomial"}</span>
      </div>
    </figure>
  )
}
