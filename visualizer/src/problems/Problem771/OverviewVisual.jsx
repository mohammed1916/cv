export default function OverviewVisual() {
  return (
    <figure className="ov771" aria-label="Count jewels">
      <style>{`
        .ov771 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov771 figcaption { font-weight: 600; color: var(--text); }
        .ov771-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov771-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov771-glow 2.4s ease-in-out infinite; }
        .ov771-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov771-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov771-pulse 2.4s ease-in-out infinite; }
        .ov771-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov771-arrow { color: var(--text-dim); animation: ov771-nudge 1.2s ease-in-out infinite; }
        .ov771-stage { display: flex; justify-content: center; }
        .ov771-svg { width: min(260px, 100%); height: auto; }
        .ov771-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov771-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov771-pulse 2.4s ease-in-out infinite; }
        .ov771-cell { fill: var(--surface2); stroke: var(--border); animation: ov771-fill 2.4s ease-in-out infinite; }
        .ov771-dot { fill: var(--primary); }
        @keyframes ov771-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov771-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov771-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov771-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov771 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Count jewels"}</figcaption>
      <div className="ov771-row" aria-label="Input">{["jewels", "stones"].map((t, i) => (<span key={i} className="ov771-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov771-flow">
        <span className="ov771-step">{"Check each stone"}</span>
        <span className="ov771-arrow" aria-hidden="true">→</span>
        <span className="ov771-goal">{"Count"}</span>
      </div>
    </figure>
  )
}
