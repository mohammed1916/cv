export default function OverviewVisual() {
  return (
    <figure className="ov672" aria-label="Light patterns after m presses">
      <style>{`
        .ov672 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov672 figcaption { font-weight: 600; color: var(--text); }
        .ov672-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov672-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov672-glow 2.4s ease-in-out infinite; }
        .ov672-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov672-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov672-pulse 2.4s ease-in-out infinite; }
        .ov672-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov672-arrow { color: var(--text-dim); animation: ov672-nudge 1.2s ease-in-out infinite; }
        .ov672-stage { display: flex; justify-content: center; }
        .ov672-svg { width: min(260px, 100%); height: auto; }
        .ov672-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov672-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov672-pulse 2.4s ease-in-out infinite; }
        .ov672-cell { fill: var(--surface2); stroke: var(--border); animation: ov672-fill 2.4s ease-in-out infinite; }
        .ov672-dot { fill: var(--primary); }
        @keyframes ov672-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov672-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov672-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov672-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov672 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Light patterns after m presses"}</figcaption>
      <div className="ov672-row" aria-label="Input">{["4 buttons", "m presses"].map((t, i) => (<span key={i} className="ov672-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov672-flow">
        <span className="ov672-step">{"Apply each combination"}</span>
        <span className="ov672-arrow" aria-hidden="true">→</span>
        <span className="ov672-goal">{"Distinct patterns"}</span>
      </div>
    </figure>
  )
}
