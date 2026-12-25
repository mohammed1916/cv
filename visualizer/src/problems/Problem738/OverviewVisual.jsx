export default function OverviewVisual() {
  return (
    <figure className="ov738" aria-label="Largest monotone digits">
      <style>{`
        .ov738 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov738 figcaption { font-weight: 600; color: var(--text); }
        .ov738-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov738-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov738-glow 2.4s ease-in-out infinite; }
        .ov738-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov738-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov738-pulse 2.4s ease-in-out infinite; }
        .ov738-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov738-arrow { color: var(--text-dim); animation: ov738-nudge 1.2s ease-in-out infinite; }
        .ov738-stage { display: flex; justify-content: center; }
        .ov738-svg { width: min(260px, 100%); height: auto; }
        .ov738-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov738-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov738-pulse 2.4s ease-in-out infinite; }
        .ov738-cell { fill: var(--surface2); stroke: var(--border); animation: ov738-fill 2.4s ease-in-out infinite; }
        .ov738-dot { fill: var(--primary); }
        @keyframes ov738-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov738-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov738-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov738-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov738 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Largest monotone digits"}</figcaption>
      <div className="ov738-row" aria-label="Input">{["3", "2", "4"].map((t, i) => (<span key={i} className="ov738-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov738-flow">
        <span className="ov738-step">{"Fix first drop"}</span>
        <span className="ov738-arrow" aria-hidden="true">→</span>
        <span className="ov738-goal">{"Largest number"}</span>
      </div>
    </figure>
  )
}
