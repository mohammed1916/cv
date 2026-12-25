export default function OverviewVisual() {
  return (
    <figure className="ov846" aria-label="Hand split into straights">
      <style>{`
        .ov846 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov846 figcaption { font-weight: 600; color: var(--text); }
        .ov846-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov846-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov846-glow 2.4s ease-in-out infinite; }
        .ov846-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov846-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov846-pulse 2.4s ease-in-out infinite; }
        .ov846-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov846-arrow { color: var(--text-dim); animation: ov846-nudge 1.2s ease-in-out infinite; }
        .ov846-stage { display: flex; justify-content: center; }
        .ov846-svg { width: min(260px, 100%); height: auto; }
        .ov846-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov846-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov846-pulse 2.4s ease-in-out infinite; }
        .ov846-cell { fill: var(--surface2); stroke: var(--border); animation: ov846-fill 2.4s ease-in-out infinite; }
        .ov846-dot { fill: var(--primary); }
        @keyframes ov846-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov846-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov846-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov846-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov846 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Hand split into straights"}</figcaption>
      <div className="ov846-row" aria-label="Input">{["1", "2", "3", "4", "5", "6"].map((t, i) => (<span key={i} className="ov846-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov846-flow">
        <span className="ov846-step">{"Take consecutive groups"}</span>
        <span className="ov846-arrow" aria-hidden="true">→</span>
        <span className="ov846-goal">{"Possible?"}</span>
      </div>
    </figure>
  )
}
