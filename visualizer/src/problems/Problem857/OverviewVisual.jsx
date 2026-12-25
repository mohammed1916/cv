export default function OverviewVisual() {
  return (
    <figure className="ov857" aria-label="Min cost hire workers">
      <style>{`
        .ov857 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov857 figcaption { font-weight: 600; color: var(--text); }
        .ov857-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov857-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov857-glow 2.4s ease-in-out infinite; }
        .ov857-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov857-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov857-pulse 2.4s ease-in-out infinite; }
        .ov857-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov857-arrow { color: var(--text-dim); animation: ov857-nudge 1.2s ease-in-out infinite; }
        .ov857-stage { display: flex; justify-content: center; }
        .ov857-svg { width: min(260px, 100%); height: auto; }
        .ov857-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov857-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov857-pulse 2.4s ease-in-out infinite; }
        .ov857-cell { fill: var(--surface2); stroke: var(--border); animation: ov857-fill 2.4s ease-in-out infinite; }
        .ov857-dot { fill: var(--primary); }
        @keyframes ov857-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov857-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov857-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov857-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov857 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Min cost hire workers"}</figcaption>
      <div className="ov857-row" aria-label="Input">{["quality", "wage"].map((t, i) => (<span key={i} className="ov857-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov857-flow">
        <span className="ov857-step">{"Sort ratio, heap"}</span>
        <span className="ov857-arrow" aria-hidden="true">→</span>
        <span className="ov857-goal">{"Min cost"}</span>
      </div>
    </figure>
  )
}
