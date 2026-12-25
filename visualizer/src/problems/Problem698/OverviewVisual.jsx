export default function OverviewVisual() {
  return (
    <figure className="ov698" aria-label="Split into k equal sums">
      <style>{`
        .ov698 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov698 figcaption { font-weight: 600; color: var(--text); }
        .ov698-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov698-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov698-glow 2.4s ease-in-out infinite; }
        .ov698-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov698-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov698-pulse 2.4s ease-in-out infinite; }
        .ov698-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov698-arrow { color: var(--text-dim); animation: ov698-nudge 1.2s ease-in-out infinite; }
        .ov698-stage { display: flex; justify-content: center; }
        .ov698-svg { width: min(260px, 100%); height: auto; }
        .ov698-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov698-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov698-pulse 2.4s ease-in-out infinite; }
        .ov698-cell { fill: var(--surface2); stroke: var(--border); animation: ov698-fill 2.4s ease-in-out infinite; }
        .ov698-dot { fill: var(--primary); }
        @keyframes ov698-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov698-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov698-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov698-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov698 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Split into k equal sums"}</figcaption>
      <div className="ov698-row" aria-label="Input">{["4", "3", "2", "3", "5"].map((t, i) => (<span key={i} className="ov698-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov698-flow">
        <span className="ov698-step">{"Fill buckets to target"}</span>
        <span className="ov698-arrow" aria-hidden="true">→</span>
        <span className="ov698-goal">{"Can split?"}</span>
      </div>
    </figure>
  )
}
