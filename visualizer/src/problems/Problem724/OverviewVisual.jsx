export default function OverviewVisual() {
  return (
    <figure className="ov724" aria-label="Pivot index sums">
      <style>{`
        .ov724 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov724 figcaption { font-weight: 600; color: var(--text); }
        .ov724-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov724-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov724-glow 2.4s ease-in-out infinite; }
        .ov724-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov724-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov724-pulse 2.4s ease-in-out infinite; }
        .ov724-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov724-arrow { color: var(--text-dim); animation: ov724-nudge 1.2s ease-in-out infinite; }
        .ov724-stage { display: flex; justify-content: center; }
        .ov724-svg { width: min(260px, 100%); height: auto; }
        .ov724-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov724-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov724-pulse 2.4s ease-in-out infinite; }
        .ov724-cell { fill: var(--surface2); stroke: var(--border); animation: ov724-fill 2.4s ease-in-out infinite; }
        .ov724-dot { fill: var(--primary); }
        @keyframes ov724-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov724-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov724-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov724-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov724 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Pivot index sums"}</figcaption>
      <div className="ov724-row" aria-label="Input">{["1", "7", "3", "6", "5", "6"].map((t, i) => (<span key={i} className="ov724-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov724-flow">
        <span className="ov724-step">{"Left sum equals right"}</span>
        <span className="ov724-arrow" aria-hidden="true">→</span>
        <span className="ov724-goal">{"Pivot index"}</span>
      </div>
    </figure>
  )
}
