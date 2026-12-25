export default function OverviewVisual() {
  return (
    <figure className="ov673" aria-label="Count longest increasing runs">
      <style>{`
        .ov673 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov673 figcaption { font-weight: 600; color: var(--text); }
        .ov673-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov673-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov673-glow 2.4s ease-in-out infinite; }
        .ov673-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov673-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov673-pulse 2.4s ease-in-out infinite; }
        .ov673-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov673-arrow { color: var(--text-dim); animation: ov673-nudge 1.2s ease-in-out infinite; }
        .ov673-stage { display: flex; justify-content: center; }
        .ov673-svg { width: min(260px, 100%); height: auto; }
        .ov673-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov673-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov673-pulse 2.4s ease-in-out infinite; }
        .ov673-cell { fill: var(--surface2); stroke: var(--border); animation: ov673-fill 2.4s ease-in-out infinite; }
        .ov673-dot { fill: var(--primary); }
        @keyframes ov673-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov673-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov673-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov673-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov673 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Count longest increasing runs"}</figcaption>
      <div className="ov673-row" aria-label="Input">{["1", "3", "5", "4", "7"].map((t, i) => (<span key={i} className="ov673-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov673-flow">
        <span className="ov673-step">{"Track lengths and counts"}</span>
        <span className="ov673-arrow" aria-hidden="true">→</span>
        <span className="ov673-goal">{"Count of longest"}</span>
      </div>
    </figure>
  )
}
