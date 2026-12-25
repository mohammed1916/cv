export default function OverviewVisual() {
  return (
    <figure className="ov752" aria-label="Open lock turns">
      <style>{`
        .ov752 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov752 figcaption { font-weight: 600; color: var(--text); }
        .ov752-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov752-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov752-glow 2.4s ease-in-out infinite; }
        .ov752-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov752-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov752-pulse 2.4s ease-in-out infinite; }
        .ov752-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov752-arrow { color: var(--text-dim); animation: ov752-nudge 1.2s ease-in-out infinite; }
        .ov752-stage { display: flex; justify-content: center; }
        .ov752-svg { width: min(260px, 100%); height: auto; }
        .ov752-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov752-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov752-pulse 2.4s ease-in-out infinite; }
        .ov752-cell { fill: var(--surface2); stroke: var(--border); animation: ov752-fill 2.4s ease-in-out infinite; }
        .ov752-dot { fill: var(--primary); }
        @keyframes ov752-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov752-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov752-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov752-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov752 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Open lock turns"}</figcaption>
      <div className="ov752-row" aria-label="Input">{["0000 to target"].map((t, i) => (<span key={i} className="ov752-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov752-flow">
        <span className="ov752-step">{"Turn one wheel at a time"}</span>
        <span className="ov752-arrow" aria-hidden="true">→</span>
        <span className="ov752-goal">{"Fewest turns"}</span>
      </div>
    </figure>
  )
}
