export default function OverviewVisual() {
  return (
    <figure className="ov689" aria-label="Three non-overlapping windows">
      <style>{`
        .ov689 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov689 figcaption { font-weight: 600; color: var(--text); }
        .ov689-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov689-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov689-glow 2.4s ease-in-out infinite; }
        .ov689-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov689-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov689-pulse 2.4s ease-in-out infinite; }
        .ov689-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov689-arrow { color: var(--text-dim); animation: ov689-nudge 1.2s ease-in-out infinite; }
        .ov689-stage { display: flex; justify-content: center; }
        .ov689-svg { width: min(260px, 100%); height: auto; }
        .ov689-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov689-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov689-pulse 2.4s ease-in-out infinite; }
        .ov689-cell { fill: var(--surface2); stroke: var(--border); animation: ov689-fill 2.4s ease-in-out infinite; }
        .ov689-dot { fill: var(--primary); }
        @keyframes ov689-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov689-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov689-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov689-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov689 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Three non-overlapping windows"}</figcaption>
      <div className="ov689-row" aria-label="Input">{["1", "2", "3", "4", "5", "6"].map((t, i) => (<span key={i} className="ov689-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov689-flow">
        <span className="ov689-step">{"Track best three windows"}</span>
        <span className="ov689-arrow" aria-hidden="true">→</span>
        <span className="ov689-goal">{"Start indices"}</span>
      </div>
    </figure>
  )
}
