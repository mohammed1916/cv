export default function OverviewVisual() {
  return (
    <figure className="ov762" aria-label="Prime bit count in range">
      <style>{`
        .ov762 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov762 figcaption { font-weight: 600; color: var(--text); }
        .ov762-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov762-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov762-glow 2.4s ease-in-out infinite; }
        .ov762-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov762-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov762-pulse 2.4s ease-in-out infinite; }
        .ov762-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov762-arrow { color: var(--text-dim); animation: ov762-nudge 1.2s ease-in-out infinite; }
        .ov762-stage { display: flex; justify-content: center; }
        .ov762-svg { width: min(260px, 100%); height: auto; }
        .ov762-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov762-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov762-pulse 2.4s ease-in-out infinite; }
        .ov762-cell { fill: var(--surface2); stroke: var(--border); animation: ov762-fill 2.4s ease-in-out infinite; }
        .ov762-dot { fill: var(--primary); }
        @keyframes ov762-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov762-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov762-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov762-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov762 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Prime bit count in range"}</figcaption>
      <div className="ov762-row" aria-label="Input">{["range 6..10"].map((t, i) => (<span key={i} className="ov762-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov762-flow">
        <span className="ov762-step">{"Count set bits"}</span>
        <span className="ov762-arrow" aria-hidden="true">→</span>
        <span className="ov762-goal">{"Count"}</span>
      </div>
    </figure>
  )
}
