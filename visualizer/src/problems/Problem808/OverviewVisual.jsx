export default function OverviewVisual() {
  return (
    <figure className="ov808" aria-label="Soup servings probability">
      <style>{`
        .ov808 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov808 figcaption { font-weight: 600; color: var(--text); }
        .ov808-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov808-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov808-glow 2.4s ease-in-out infinite; }
        .ov808-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov808-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov808-pulse 2.4s ease-in-out infinite; }
        .ov808-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov808-arrow { color: var(--text-dim); animation: ov808-nudge 1.2s ease-in-out infinite; }
        .ov808-stage { display: flex; justify-content: center; }
        .ov808-svg { width: min(260px, 100%); height: auto; }
        .ov808-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov808-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov808-pulse 2.4s ease-in-out infinite; }
        .ov808-cell { fill: var(--surface2); stroke: var(--border); animation: ov808-fill 2.4s ease-in-out infinite; }
        .ov808-dot { fill: var(--primary); }
        @keyframes ov808-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov808-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov808-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov808-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov808 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Soup servings probability"}</figcaption>
      <div className="ov808-row" aria-label="Input">{["n ml"].map((t, i) => (<span key={i} className="ov808-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov808-flow">
        <span className="ov808-step">{"Pick portions"}</span>
        <span className="ov808-arrow" aria-hidden="true">→</span>
        <span className="ov808-goal">{"Probability"}</span>
      </div>
    </figure>
  )
}
