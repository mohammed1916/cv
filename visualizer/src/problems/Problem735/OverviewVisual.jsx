export default function OverviewVisual() {
  return (
    <figure className="ov735" aria-label="Asteroid collisions">
      <style>{`
        .ov735 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov735 figcaption { font-weight: 600; color: var(--text); }
        .ov735-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov735-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov735-glow 2.4s ease-in-out infinite; }
        .ov735-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov735-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov735-pulse 2.4s ease-in-out infinite; }
        .ov735-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov735-arrow { color: var(--text-dim); animation: ov735-nudge 1.2s ease-in-out infinite; }
        .ov735-stage { display: flex; justify-content: center; }
        .ov735-svg { width: min(260px, 100%); height: auto; }
        .ov735-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov735-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov735-pulse 2.4s ease-in-out infinite; }
        .ov735-cell { fill: var(--surface2); stroke: var(--border); animation: ov735-fill 2.4s ease-in-out infinite; }
        .ov735-dot { fill: var(--primary); }
        @keyframes ov735-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov735-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov735-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov735-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov735 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Asteroid collisions"}</figcaption>
      <div className="ov735-row" aria-label="Input">{["5", "10", "-5", "-10", "8"].map((t, i) => (<span key={i} className="ov735-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov735-flow">
        <span className="ov735-step">{"Stack and collide"}</span>
        <span className="ov735-arrow" aria-hidden="true">→</span>
        <span className="ov735-goal">{"Survivors"}</span>
      </div>
    </figure>
  )
}
