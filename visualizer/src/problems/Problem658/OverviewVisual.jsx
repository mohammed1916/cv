export default function OverviewVisual() {
  return (
    <figure className="ov658" aria-label="K closest to target">
      <style>{`
        .ov658 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov658 figcaption { font-weight: 600; color: var(--text); }
        .ov658-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov658-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov658-glow 2.4s ease-in-out infinite; }
        .ov658-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov658-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov658-pulse 2.4s ease-in-out infinite; }
        .ov658-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov658-arrow { color: var(--text-dim); animation: ov658-nudge 1.2s ease-in-out infinite; }
        .ov658-stage { display: flex; justify-content: center; }
        .ov658-svg { width: min(260px, 100%); height: auto; }
        .ov658-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov658-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov658-pulse 2.4s ease-in-out infinite; }
        .ov658-cell { fill: var(--surface2); stroke: var(--border); animation: ov658-fill 2.4s ease-in-out infinite; }
        .ov658-dot { fill: var(--primary); }
        @keyframes ov658-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov658-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov658-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov658-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov658 * { animation: none !important; } }
      `}</style>
      <figcaption>{"K closest to target"}</figcaption>
      <div className="ov658-row" aria-label="Input">{["1", "3", "5", "8", "11"].map((t, i) => (<span key={i} className="ov658-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov658-flow">
        <span className="ov658-step">{"Grow window toward target"}</span>
        <span className="ov658-arrow" aria-hidden="true">→</span>
        <span className="ov658-goal">{"k nearest values"}</span>
      </div>
    </figure>
  )
}
