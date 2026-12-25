export default function OverviewVisual() {
  return (
    <figure className="ov748" aria-label="Shortest completing word">
      <style>{`
        .ov748 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov748 figcaption { font-weight: 600; color: var(--text); }
        .ov748-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov748-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov748-glow 2.4s ease-in-out infinite; }
        .ov748-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov748-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov748-pulse 2.4s ease-in-out infinite; }
        .ov748-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov748-arrow { color: var(--text-dim); animation: ov748-nudge 1.2s ease-in-out infinite; }
        .ov748-stage { display: flex; justify-content: center; }
        .ov748-svg { width: min(260px, 100%); height: auto; }
        .ov748-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov748-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov748-pulse 2.4s ease-in-out infinite; }
        .ov748-cell { fill: var(--surface2); stroke: var(--border); animation: ov748-fill 2.4s ease-in-out infinite; }
        .ov748-dot { fill: var(--primary); }
        @keyframes ov748-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov748-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov748-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov748-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov748 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Shortest completing word"}</figcaption>
      <div className="ov748-row" aria-label="Input">{["plate letters"].map((t, i) => (<span key={i} className="ov748-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov748-flow">
        <span className="ov748-step">{"Count letters needed"}</span>
        <span className="ov748-arrow" aria-hidden="true">→</span>
        <span className="ov748-goal">{"Shortest word"}</span>
      </div>
    </figure>
  )
}
