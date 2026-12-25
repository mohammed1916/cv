export default function OverviewVisual() {
  return (
    <figure className="ov706" aria-label="Hash map of integers">
      <style>{`
        .ov706 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov706 figcaption { font-weight: 600; color: var(--text); }
        .ov706-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov706-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov706-glow 2.4s ease-in-out infinite; }
        .ov706-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov706-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov706-pulse 2.4s ease-in-out infinite; }
        .ov706-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov706-arrow { color: var(--text-dim); animation: ov706-nudge 1.2s ease-in-out infinite; }
        .ov706-stage { display: flex; justify-content: center; }
        .ov706-svg { width: min(260px, 100%); height: auto; }
        .ov706-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov706-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov706-pulse 2.4s ease-in-out infinite; }
        .ov706-cell { fill: var(--surface2); stroke: var(--border); animation: ov706-fill 2.4s ease-in-out infinite; }
        .ov706-dot { fill: var(--primary); }
        @keyframes ov706-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov706-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov706-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov706-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov706 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Hash map of integers"}</figcaption>
      <div className="ov706-row" aria-label="Input">{["put", "get", "remove"].map((t, i) => (<span key={i} className="ov706-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov706-flow">
        <span className="ov706-step">{"Hash into buckets"}</span>
        <span className="ov706-arrow" aria-hidden="true">→</span>
        <span className="ov706-goal">{"Value by key"}</span>
      </div>
    </figure>
  )
}
