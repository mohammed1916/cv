export default function OverviewVisual() {
  return (
    <figure className="ov677" aria-label="Sum values by prefix">
      <style>{`
        .ov677 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov677 figcaption { font-weight: 600; color: var(--text); }
        .ov677-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov677-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov677-glow 2.4s ease-in-out infinite; }
        .ov677-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov677-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov677-pulse 2.4s ease-in-out infinite; }
        .ov677-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov677-arrow { color: var(--text-dim); animation: ov677-nudge 1.2s ease-in-out infinite; }
        .ov677-stage { display: flex; justify-content: center; }
        .ov677-svg { width: min(260px, 100%); height: auto; }
        .ov677-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov677-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov677-pulse 2.4s ease-in-out infinite; }
        .ov677-cell { fill: var(--surface2); stroke: var(--border); animation: ov677-fill 2.4s ease-in-out infinite; }
        .ov677-dot { fill: var(--primary); }
        @keyframes ov677-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov677-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov677-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov677-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov677 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Sum values by prefix"}</figcaption>
      <div className="ov677-row" aria-label="Input">{["apple 3", "app 2", "b 5"].map((t, i) => (<span key={i} className="ov677-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov677-flow">
        <span className="ov677-step">{"Match keys with prefix"}</span>
        <span className="ov677-arrow" aria-hidden="true">→</span>
        <span className="ov677-goal">{"Prefix sum"}</span>
      </div>
    </figure>
  )
}
