export default function OverviewVisual() {
  return (
    <figure className="ov852" aria-label="Peak in mountain array">
      <style>{`
        .ov852 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov852 figcaption { font-weight: 600; color: var(--text); }
        .ov852-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov852-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov852-glow 2.4s ease-in-out infinite; }
        .ov852-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov852-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov852-pulse 2.4s ease-in-out infinite; }
        .ov852-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov852-arrow { color: var(--text-dim); animation: ov852-nudge 1.2s ease-in-out infinite; }
        .ov852-stage { display: flex; justify-content: center; }
        .ov852-svg { width: min(260px, 100%); height: auto; }
        .ov852-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov852-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov852-pulse 2.4s ease-in-out infinite; }
        .ov852-cell { fill: var(--surface2); stroke: var(--border); animation: ov852-fill 2.4s ease-in-out infinite; }
        .ov852-dot { fill: var(--primary); }
        @keyframes ov852-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov852-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov852-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov852-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov852 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Peak in mountain array"}</figcaption>
      <div className="ov852-row" aria-label="Input">{["1", "3", "5", "4", "2"].map((t, i) => (<span key={i} className="ov852-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov852-flow">
        <span className="ov852-step">{"Compare neighbours"}</span>
        <span className="ov852-arrow" aria-hidden="true">→</span>
        <span className="ov852-goal">{"Peak index"}</span>
      </div>
    </figure>
  )
}
