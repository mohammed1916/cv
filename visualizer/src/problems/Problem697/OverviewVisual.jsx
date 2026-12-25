export default function OverviewVisual() {
  return (
    <figure className="ov697" aria-label="Shortest slice with same degree">
      <style>{`
        .ov697 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov697 figcaption { font-weight: 600; color: var(--text); }
        .ov697-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov697-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov697-glow 2.4s ease-in-out infinite; }
        .ov697-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov697-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov697-pulse 2.4s ease-in-out infinite; }
        .ov697-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov697-arrow { color: var(--text-dim); animation: ov697-nudge 1.2s ease-in-out infinite; }
        .ov697-stage { display: flex; justify-content: center; }
        .ov697-svg { width: min(260px, 100%); height: auto; }
        .ov697-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov697-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov697-pulse 2.4s ease-in-out infinite; }
        .ov697-cell { fill: var(--surface2); stroke: var(--border); animation: ov697-fill 2.4s ease-in-out infinite; }
        .ov697-dot { fill: var(--primary); }
        @keyframes ov697-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov697-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov697-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov697-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov697 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Shortest slice with same degree"}</figcaption>
      <div className="ov697-row" aria-label="Input">{["1", "2", "2", "3", "1"].map((t, i) => (<span key={i} className="ov697-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov697-flow">
        <span className="ov697-step">{"Track first and last index"}</span>
        <span className="ov697-arrow" aria-hidden="true">→</span>
        <span className="ov697-goal">{"Shortest length"}</span>
      </div>
    </figure>
  )
}
