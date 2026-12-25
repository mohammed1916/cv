export default function OverviewVisual() {
  return (
    <figure className="ov693" aria-label="Alternating bits check">
      <style>{`
        .ov693 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov693 figcaption { font-weight: 600; color: var(--text); }
        .ov693-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov693-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov693-glow 2.4s ease-in-out infinite; }
        .ov693-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov693-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov693-pulse 2.4s ease-in-out infinite; }
        .ov693-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov693-arrow { color: var(--text-dim); animation: ov693-nudge 1.2s ease-in-out infinite; }
        .ov693-stage { display: flex; justify-content: center; }
        .ov693-svg { width: min(260px, 100%); height: auto; }
        .ov693-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov693-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov693-pulse 2.4s ease-in-out infinite; }
        .ov693-cell { fill: var(--surface2); stroke: var(--border); animation: ov693-fill 2.4s ease-in-out infinite; }
        .ov693-dot { fill: var(--primary); }
        @keyframes ov693-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov693-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov693-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov693-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov693 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Alternating bits check"}</figcaption>
      <div className="ov693-row" aria-label="Input">{["1", "0", "1", "0", "1"].map((t, i) => (<span key={i} className="ov693-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov693-flow">
        <span className="ov693-step">{"Compare neighbouring bits"}</span>
        <span className="ov693-arrow" aria-hidden="true">→</span>
        <span className="ov693-goal">{"Alternating?"}</span>
      </div>
    </figure>
  )
}
