export default function OverviewVisual() {
  return (
    <figure className="ov670" aria-label="Largest number by one swap">
      <style>{`
        .ov670 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov670 figcaption { font-weight: 600; color: var(--text); }
        .ov670-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov670-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov670-glow 2.4s ease-in-out infinite; }
        .ov670-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov670-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov670-pulse 2.4s ease-in-out infinite; }
        .ov670-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov670-arrow { color: var(--text-dim); animation: ov670-nudge 1.2s ease-in-out infinite; }
        .ov670-stage { display: flex; justify-content: center; }
        .ov670-svg { width: min(260px, 100%); height: auto; }
        .ov670-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov670-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov670-pulse 2.4s ease-in-out infinite; }
        .ov670-cell { fill: var(--surface2); stroke: var(--border); animation: ov670-fill 2.4s ease-in-out infinite; }
        .ov670-dot { fill: var(--primary); }
        @keyframes ov670-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov670-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov670-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov670-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov670 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Largest number by one swap"}</figcaption>
      <div className="ov670-row" aria-label="Input">{["2", "7", "3", "6"].map((t, i) => (<span key={i} className="ov670-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov670-flow">
        <span className="ov670-step">{"Swap two digits once"}</span>
        <span className="ov670-arrow" aria-hidden="true">→</span>
        <span className="ov670-goal">{"Largest number"}</span>
      </div>
    </figure>
  )
}
