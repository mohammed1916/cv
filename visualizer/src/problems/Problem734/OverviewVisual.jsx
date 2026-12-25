export default function OverviewVisual() {
  return (
    <figure className="ov734" aria-label="Similar sentences by pairs">
      <style>{`
        .ov734 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov734 figcaption { font-weight: 600; color: var(--text); }
        .ov734-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov734-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov734-glow 2.4s ease-in-out infinite; }
        .ov734-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov734-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov734-pulse 2.4s ease-in-out infinite; }
        .ov734-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov734-arrow { color: var(--text-dim); animation: ov734-nudge 1.2s ease-in-out infinite; }
        .ov734-stage { display: flex; justify-content: center; }
        .ov734-svg { width: min(260px, 100%); height: auto; }
        .ov734-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov734-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov734-pulse 2.4s ease-in-out infinite; }
        .ov734-cell { fill: var(--surface2); stroke: var(--border); animation: ov734-fill 2.4s ease-in-out infinite; }
        .ov734-dot { fill: var(--primary); }
        @keyframes ov734-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov734-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov734-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov734-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov734 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Similar sentences by pairs"}</figcaption>
      <div className="ov734-row" aria-label="Input">{["great-good", "fine-good"].map((t, i) => (<span key={i} className="ov734-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov734-flow">
        <span className="ov734-step">{"Match word pairs"}</span>
        <span className="ov734-arrow" aria-hidden="true">→</span>
        <span className="ov734-goal">{"Similar?"}</span>
      </div>
    </figure>
  )
}
