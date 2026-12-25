export default function OverviewVisual() {
  return (
    <figure className="ov788" aria-label="Count good numbers">
      <style>{`
        .ov788 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov788 figcaption { font-weight: 600; color: var(--text); }
        .ov788-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov788-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov788-glow 2.4s ease-in-out infinite; }
        .ov788-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov788-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov788-pulse 2.4s ease-in-out infinite; }
        .ov788-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov788-arrow { color: var(--text-dim); animation: ov788-nudge 1.2s ease-in-out infinite; }
        .ov788-stage { display: flex; justify-content: center; }
        .ov788-svg { width: min(260px, 100%); height: auto; }
        .ov788-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov788-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov788-pulse 2.4s ease-in-out infinite; }
        .ov788-cell { fill: var(--surface2); stroke: var(--border); animation: ov788-fill 2.4s ease-in-out infinite; }
        .ov788-dot { fill: var(--primary); }
        @keyframes ov788-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov788-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov788-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov788-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov788 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Count good numbers"}</figcaption>
      <div className="ov788-row" aria-label="Input">{["digits rotate"].map((t, i) => (<span key={i} className="ov788-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov788-flow">
        <span className="ov788-step">{"Check each digit"}</span>
        <span className="ov788-arrow" aria-hidden="true">→</span>
        <span className="ov788-goal">{"Count"}</span>
      </div>
    </figure>
  )
}
