export default function OverviewVisual() {
  return (
    <figure className="ov760" aria-label="Anagram index mapping">
      <style>{`
        .ov760 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov760 figcaption { font-weight: 600; color: var(--text); }
        .ov760-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov760-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov760-glow 2.4s ease-in-out infinite; }
        .ov760-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov760-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov760-pulse 2.4s ease-in-out infinite; }
        .ov760-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov760-arrow { color: var(--text-dim); animation: ov760-nudge 1.2s ease-in-out infinite; }
        .ov760-stage { display: flex; justify-content: center; }
        .ov760-svg { width: min(260px, 100%); height: auto; }
        .ov760-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov760-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov760-pulse 2.4s ease-in-out infinite; }
        .ov760-cell { fill: var(--surface2); stroke: var(--border); animation: ov760-fill 2.4s ease-in-out infinite; }
        .ov760-dot { fill: var(--primary); }
        @keyframes ov760-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov760-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov760-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov760-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov760 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Anagram index mapping"}</figcaption>
      <div className="ov760-row" aria-label="Input">{["arr", "anagram arr"].map((t, i) => (<span key={i} className="ov760-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov760-flow">
        <span className="ov760-step">{"Look up each index"}</span>
        <span className="ov760-arrow" aria-hidden="true">→</span>
        <span className="ov760-goal">{"Mapping"}</span>
      </div>
    </figure>
  )
}
