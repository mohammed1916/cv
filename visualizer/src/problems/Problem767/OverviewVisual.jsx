export default function OverviewVisual() {
  return (
    <figure className="ov767" aria-label="Reorganise string no neighbours">
      <style>{`
        .ov767 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov767 figcaption { font-weight: 600; color: var(--text); }
        .ov767-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov767-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov767-glow 2.4s ease-in-out infinite; }
        .ov767-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov767-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov767-pulse 2.4s ease-in-out infinite; }
        .ov767-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov767-arrow { color: var(--text-dim); animation: ov767-nudge 1.2s ease-in-out infinite; }
        .ov767-stage { display: flex; justify-content: center; }
        .ov767-svg { width: min(260px, 100%); height: auto; }
        .ov767-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov767-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov767-pulse 2.4s ease-in-out infinite; }
        .ov767-cell { fill: var(--surface2); stroke: var(--border); animation: ov767-fill 2.4s ease-in-out infinite; }
        .ov767-dot { fill: var(--primary); }
        @keyframes ov767-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov767-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov767-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov767-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov767 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Reorganise string no neighbours"}</figcaption>
      <div className="ov767-row" aria-label="Input">{["a", "a", "b"].map((t, i) => (<span key={i} className="ov767-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov767-flow">
        <span className="ov767-step">{"Place most common first"}</span>
        <span className="ov767-arrow" aria-hidden="true">→</span>
        <span className="ov767-goal">{"Rearranged string"}</span>
      </div>
    </figure>
  )
}
