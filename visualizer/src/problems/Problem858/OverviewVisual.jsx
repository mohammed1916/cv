export default function OverviewVisual() {
  return (
    <figure className="ov858" aria-label="Mirror light path">
      <style>{`
        .ov858 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov858 figcaption { font-weight: 600; color: var(--text); }
        .ov858-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov858-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov858-glow 2.4s ease-in-out infinite; }
        .ov858-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov858-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov858-pulse 2.4s ease-in-out infinite; }
        .ov858-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov858-arrow { color: var(--text-dim); animation: ov858-nudge 1.2s ease-in-out infinite; }
        .ov858-stage { display: flex; justify-content: center; }
        .ov858-svg { width: min(260px, 100%); height: auto; }
        .ov858-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov858-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov858-pulse 2.4s ease-in-out infinite; }
        .ov858-cell { fill: var(--surface2); stroke: var(--border); animation: ov858-fill 2.4s ease-in-out infinite; }
        .ov858-dot { fill: var(--primary); }
        @keyframes ov858-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov858-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov858-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov858-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov858 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Mirror light path"}</figcaption>
      <div className="ov858-row" aria-label="Input">{["p", "q", "room"].map((t, i) => (<span key={i} className="ov858-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov858-flow">
        <span className="ov858-step">{"Follow reflections"}</span>
        <span className="ov858-arrow" aria-hidden="true">→</span>
        <span className="ov858-goal">{"Receptor corner"}</span>
      </div>
    </figure>
  )
}
