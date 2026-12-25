export default function OverviewVisual() {
  return (
    <figure className="ov674" aria-label="Longest increasing neighbour run">
      <style>{`
        .ov674 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov674 figcaption { font-weight: 600; color: var(--text); }
        .ov674-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov674-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov674-glow 2.4s ease-in-out infinite; }
        .ov674-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov674-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov674-pulse 2.4s ease-in-out infinite; }
        .ov674-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov674-arrow { color: var(--text-dim); animation: ov674-nudge 1.2s ease-in-out infinite; }
        .ov674-stage { display: flex; justify-content: center; }
        .ov674-svg { width: min(260px, 100%); height: auto; }
        .ov674-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov674-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov674-pulse 2.4s ease-in-out infinite; }
        .ov674-cell { fill: var(--surface2); stroke: var(--border); animation: ov674-fill 2.4s ease-in-out infinite; }
        .ov674-dot { fill: var(--primary); }
        @keyframes ov674-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov674-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov674-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov674-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov674 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Longest increasing neighbour run"}</figcaption>
      <div className="ov674-row" aria-label="Input">{["1", "3", "5", "4", "7"].map((t, i) => (<span key={i} className="ov674-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov674-flow">
        <span className="ov674-step">{"Scan neighbour pairs"}</span>
        <span className="ov674-arrow" aria-hidden="true">→</span>
        <span className="ov674-goal">{"Longest run"}</span>
      </div>
    </figure>
  )
}
