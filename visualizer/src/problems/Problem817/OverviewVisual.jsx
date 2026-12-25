export default function OverviewVisual() {
  return (
    <figure className="ov817" aria-label="Count runs in list">
      <style>{`
        .ov817 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov817 figcaption { font-weight: 600; color: var(--text); }
        .ov817-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov817-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov817-glow 2.4s ease-in-out infinite; }
        .ov817-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov817-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov817-pulse 2.4s ease-in-out infinite; }
        .ov817-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov817-arrow { color: var(--text-dim); animation: ov817-nudge 1.2s ease-in-out infinite; }
        .ov817-stage { display: flex; justify-content: center; }
        .ov817-svg { width: min(260px, 100%); height: auto; }
        .ov817-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov817-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov817-pulse 2.4s ease-in-out infinite; }
        .ov817-cell { fill: var(--surface2); stroke: var(--border); animation: ov817-fill 2.4s ease-in-out infinite; }
        .ov817-dot { fill: var(--primary); }
        @keyframes ov817-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov817-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov817-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov817-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov817 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Count runs in list"}</figcaption>
      <div className="ov817-row" aria-label="Input">{["nodes", "subset G"].map((t, i) => (<span key={i} className="ov817-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov817-flow">
        <span className="ov817-step">{"Group consecutive in G"}</span>
        <span className="ov817-arrow" aria-hidden="true">→</span>
        <span className="ov817-goal">{"Run count"}</span>
      </div>
    </figure>
  )
}
