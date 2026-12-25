export default function OverviewVisual() {
  return (
    <figure className="ov763" aria-label="Partition labels">
      <style>{`
        .ov763 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov763 figcaption { font-weight: 600; color: var(--text); }
        .ov763-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov763-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov763-glow 2.4s ease-in-out infinite; }
        .ov763-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov763-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov763-pulse 2.4s ease-in-out infinite; }
        .ov763-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov763-arrow { color: var(--text-dim); animation: ov763-nudge 1.2s ease-in-out infinite; }
        .ov763-stage { display: flex; justify-content: center; }
        .ov763-svg { width: min(260px, 100%); height: auto; }
        .ov763-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov763-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov763-pulse 2.4s ease-in-out infinite; }
        .ov763-cell { fill: var(--surface2); stroke: var(--border); animation: ov763-fill 2.4s ease-in-out infinite; }
        .ov763-dot { fill: var(--primary); }
        @keyframes ov763-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov763-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov763-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov763-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov763 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Partition labels"}</figcaption>
      <div className="ov763-row" aria-label="Input">{["ababcbaca"].map((t, i) => (<span key={i} className="ov763-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov763-flow">
        <span className="ov763-step">{"Extend last letter span"}</span>
        <span className="ov763-arrow" aria-hidden="true">→</span>
        <span className="ov763-goal">{"Part sizes"}</span>
      </div>
    </figure>
  )
}
