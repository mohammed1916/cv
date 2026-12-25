export default function OverviewVisual() {
  return (
    <figure className="ov833" aria-label="Find and replace in string">
      <style>{`
        .ov833 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov833 figcaption { font-weight: 600; color: var(--text); }
        .ov833-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov833-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov833-glow 2.4s ease-in-out infinite; }
        .ov833-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov833-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov833-pulse 2.4s ease-in-out infinite; }
        .ov833-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov833-arrow { color: var(--text-dim); animation: ov833-nudge 1.2s ease-in-out infinite; }
        .ov833-stage { display: flex; justify-content: center; }
        .ov833-svg { width: min(260px, 100%); height: auto; }
        .ov833-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov833-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov833-pulse 2.4s ease-in-out infinite; }
        .ov833-cell { fill: var(--surface2); stroke: var(--border); animation: ov833-fill 2.4s ease-in-out infinite; }
        .ov833-dot { fill: var(--primary); }
        @keyframes ov833-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov833-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov833-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov833-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov833 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Find and replace in string"}</figcaption>
      <div className="ov833-row" aria-label="Input">{["index", "source", "target"].map((t, i) => (<span key={i} className="ov833-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov833-flow">
        <span className="ov833-step">{"Replace if match"}</span>
        <span className="ov833-arrow" aria-hidden="true">→</span>
        <span className="ov833-goal">{"New string"}</span>
      </div>
    </figure>
  )
}
