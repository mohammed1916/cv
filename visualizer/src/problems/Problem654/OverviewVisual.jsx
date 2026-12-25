export default function OverviewVisual() {
  return (
    <figure className="ov654" aria-label="Max-based tree from array">
      <style>{`
        .ov654 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov654 figcaption { font-weight: 600; color: var(--text); }
        .ov654-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov654-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov654-glow 2.4s ease-in-out infinite; }
        .ov654-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov654-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov654-pulse 2.4s ease-in-out infinite; }
        .ov654-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov654-arrow { color: var(--text-dim); animation: ov654-nudge 1.2s ease-in-out infinite; }
        .ov654-stage { display: flex; justify-content: center; }
        .ov654-svg { width: min(260px, 100%); height: auto; }
        .ov654-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov654-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov654-pulse 2.4s ease-in-out infinite; }
        .ov654-cell { fill: var(--surface2); stroke: var(--border); animation: ov654-fill 2.4s ease-in-out infinite; }
        .ov654-dot { fill: var(--primary); }
        @keyframes ov654-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov654-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov654-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov654-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov654 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Max-based tree from array"}</figcaption>
      <div className="ov654-row" aria-label="Input">{["3", "2", "6", "1", "5"].map((t, i) => (<span key={i} className="ov654-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov654-flow">
        <span className="ov654-step">{"Pick max, split left and right"}</span>
        <span className="ov654-arrow" aria-hidden="true">→</span>
        <span className="ov654-goal">{"Max binary tree"}</span>
      </div>
    </figure>
  )
}
