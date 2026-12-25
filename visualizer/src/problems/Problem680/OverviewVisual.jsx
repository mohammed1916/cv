export default function OverviewVisual() {
  return (
    <figure className="ov680" aria-label="Palindrome after one deletion">
      <style>{`
        .ov680 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov680 figcaption { font-weight: 600; color: var(--text); }
        .ov680-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov680-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov680-glow 2.4s ease-in-out infinite; }
        .ov680-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov680-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov680-pulse 2.4s ease-in-out infinite; }
        .ov680-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov680-arrow { color: var(--text-dim); animation: ov680-nudge 1.2s ease-in-out infinite; }
        .ov680-stage { display: flex; justify-content: center; }
        .ov680-svg { width: min(260px, 100%); height: auto; }
        .ov680-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov680-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov680-pulse 2.4s ease-in-out infinite; }
        .ov680-cell { fill: var(--surface2); stroke: var(--border); animation: ov680-fill 2.4s ease-in-out infinite; }
        .ov680-dot { fill: var(--primary); }
        @keyframes ov680-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov680-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov680-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov680-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov680 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Palindrome after one deletion"}</figcaption>
      <div className="ov680-row" aria-label="Input">{["a", "b", "c", "b", "a"].map((t, i) => (<span key={i} className="ov680-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov680-flow">
        <span className="ov680-step">{"Match ends, skip one"}</span>
        <span className="ov680-arrow" aria-hidden="true">→</span>
        <span className="ov680-goal">{"Valid?"}</span>
      </div>
    </figure>
  )
}
