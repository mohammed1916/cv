export default function OverviewVisual() {
  return (
    <figure className="ov826" aria-label="Max profit job assignment">
      <style>{`
        .ov826 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov826 figcaption { font-weight: 600; color: var(--text); }
        .ov826-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov826-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov826-glow 2.4s ease-in-out infinite; }
        .ov826-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov826-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov826-pulse 2.4s ease-in-out infinite; }
        .ov826-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov826-arrow { color: var(--text-dim); animation: ov826-nudge 1.2s ease-in-out infinite; }
        .ov826-stage { display: flex; justify-content: center; }
        .ov826-svg { width: min(260px, 100%); height: auto; }
        .ov826-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov826-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov826-pulse 2.4s ease-in-out infinite; }
        .ov826-cell { fill: var(--surface2); stroke: var(--border); animation: ov826-fill 2.4s ease-in-out infinite; }
        .ov826-dot { fill: var(--primary); }
        @keyframes ov826-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov826-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov826-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov826-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov826 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Max profit job assignment"}</figcaption>
      <div className="ov826-row" aria-label="Input">{["job difficulty", "workers"].map((t, i) => (<span key={i} className="ov826-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov826-flow">
        <span className="ov826-step">{"Sort and match"}</span>
        <span className="ov826-arrow" aria-hidden="true">→</span>
        <span className="ov826-goal">{"Max profit"}</span>
      </div>
    </figure>
  )
}
