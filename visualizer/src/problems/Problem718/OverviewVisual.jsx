export default function OverviewVisual() {
  return (
    <figure className="ov718" aria-label="Longest common subarray">
      <style>{`
        .ov718 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov718 figcaption { font-weight: 600; color: var(--text); }
        .ov718-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov718-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov718-glow 2.4s ease-in-out infinite; }
        .ov718-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov718-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov718-pulse 2.4s ease-in-out infinite; }
        .ov718-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov718-arrow { color: var(--text-dim); animation: ov718-nudge 1.2s ease-in-out infinite; }
        .ov718-stage { display: flex; justify-content: center; }
        .ov718-svg { width: min(260px, 100%); height: auto; }
        .ov718-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov718-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov718-pulse 2.4s ease-in-out infinite; }
        .ov718-cell { fill: var(--surface2); stroke: var(--border); animation: ov718-fill 2.4s ease-in-out infinite; }
        .ov718-dot { fill: var(--primary); }
        @keyframes ov718-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov718-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov718-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov718-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov718 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Longest common subarray"}</figcaption>
      <div className="ov718-row" aria-label="Input">{["1", "2", "3", "2", "1"].map((t, i) => (<span key={i} className="ov718-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov718-flow">
        <span className="ov718-step">{"Slide one array over other"}</span>
        <span className="ov718-arrow" aria-hidden="true">→</span>
        <span className="ov718-goal">{"Longest length"}</span>
      </div>
    </figure>
  )
}
