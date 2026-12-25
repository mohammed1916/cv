export default function OverviewVisual() {
  return (
    <figure className="ov769" aria-label="Permutation chunks sorted">
      <style>{`
        .ov769 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov769 figcaption { font-weight: 600; color: var(--text); }
        .ov769-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov769-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov769-glow 2.4s ease-in-out infinite; }
        .ov769-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov769-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov769-pulse 2.4s ease-in-out infinite; }
        .ov769-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov769-arrow { color: var(--text-dim); animation: ov769-nudge 1.2s ease-in-out infinite; }
        .ov769-stage { display: flex; justify-content: center; }
        .ov769-svg { width: min(260px, 100%); height: auto; }
        .ov769-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov769-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov769-pulse 2.4s ease-in-out infinite; }
        .ov769-cell { fill: var(--surface2); stroke: var(--border); animation: ov769-fill 2.4s ease-in-out infinite; }
        .ov769-dot { fill: var(--primary); }
        @keyframes ov769-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov769-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov769-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov769-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov769 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Permutation chunks sorted"}</figcaption>
      <div className="ov769-row" aria-label="Input">{["1", "0", "2", "3", "4"].map((t, i) => (<span key={i} className="ov769-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov769-flow">
        <span className="ov769-step">{"Track running max"}</span>
        <span className="ov769-arrow" aria-hidden="true">→</span>
        <span className="ov769-goal">{"Chunk count"}</span>
      </div>
    </figure>
  )
}
