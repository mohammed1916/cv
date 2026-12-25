export default function OverviewVisual() {
  return (
    <figure className="ov659" aria-label="Split into runs of three">
      <style>{`
        .ov659 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov659 figcaption { font-weight: 600; color: var(--text); }
        .ov659-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov659-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov659-glow 2.4s ease-in-out infinite; }
        .ov659-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov659-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov659-pulse 2.4s ease-in-out infinite; }
        .ov659-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov659-arrow { color: var(--text-dim); animation: ov659-nudge 1.2s ease-in-out infinite; }
        .ov659-stage { display: flex; justify-content: center; }
        .ov659-svg { width: min(260px, 100%); height: auto; }
        .ov659-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov659-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov659-pulse 2.4s ease-in-out infinite; }
        .ov659-cell { fill: var(--surface2); stroke: var(--border); animation: ov659-fill 2.4s ease-in-out infinite; }
        .ov659-dot { fill: var(--primary); }
        @keyframes ov659-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov659-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov659-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov659-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov659 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Split into runs of three"}</figcaption>
      <div className="ov659-row" aria-label="Input">{["1", "2", "3", "3", "4", "5"].map((t, i) => (<span key={i} className="ov659-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov659-flow">
        <span className="ov659-step">{"Extend each chain"}</span>
        <span className="ov659-arrow" aria-hidden="true">→</span>
        <span className="ov659-goal">{"Valid split?"}</span>
      </div>
    </figure>
  )
}
