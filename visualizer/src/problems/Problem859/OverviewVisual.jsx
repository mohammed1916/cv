export default function OverviewVisual() {
  return (
    <figure className="ov859" aria-label="Swap to equal goal">
      <style>{`
        .ov859 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov859 figcaption { font-weight: 600; color: var(--text); }
        .ov859-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov859-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov859-glow 2.4s ease-in-out infinite; }
        .ov859-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov859-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov859-pulse 2.4s ease-in-out infinite; }
        .ov859-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov859-arrow { color: var(--text-dim); animation: ov859-nudge 1.2s ease-in-out infinite; }
        .ov859-stage { display: flex; justify-content: center; }
        .ov859-svg { width: min(260px, 100%); height: auto; }
        .ov859-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov859-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov859-pulse 2.4s ease-in-out infinite; }
        .ov859-cell { fill: var(--surface2); stroke: var(--border); animation: ov859-fill 2.4s ease-in-out infinite; }
        .ov859-dot { fill: var(--primary); }
        @keyframes ov859-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov859-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov859-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov859-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov859 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Swap to equal goal"}</figcaption>
      <div className="ov859-row" aria-label="Input">{["ab", "ba"].map((t, i) => (<span key={i} className="ov859-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov859-flow">
        <span className="ov859-step">{"Check mismatches"}</span>
        <span className="ov859-arrow" aria-hidden="true">→</span>
        <span className="ov859-goal">{"Yes or no"}</span>
      </div>
    </figure>
  )
}
