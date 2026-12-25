export default function OverviewVisual() {
  return (
    <figure className="ov792" aria-label="Count subsequence words">
      <style>{`
        .ov792 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov792 figcaption { font-weight: 600; color: var(--text); }
        .ov792-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov792-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov792-glow 2.4s ease-in-out infinite; }
        .ov792-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov792-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov792-pulse 2.4s ease-in-out infinite; }
        .ov792-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov792-arrow { color: var(--text-dim); animation: ov792-nudge 1.2s ease-in-out infinite; }
        .ov792-stage { display: flex; justify-content: center; }
        .ov792-svg { width: min(260px, 100%); height: auto; }
        .ov792-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov792-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov792-pulse 2.4s ease-in-out infinite; }
        .ov792-cell { fill: var(--surface2); stroke: var(--border); animation: ov792-fill 2.4s ease-in-out infinite; }
        .ov792-dot { fill: var(--primary); }
        @keyframes ov792-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov792-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov792-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov792-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov792 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Count subsequence words"}</figcaption>
      <div className="ov792-row" aria-label="Input">{["abcde", "words"].map((t, i) => (<span key={i} className="ov792-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov792-flow">
        <span className="ov792-step">{"Match each word"}</span>
        <span className="ov792-arrow" aria-hidden="true">→</span>
        <span className="ov792-goal">{"Count"}</span>
      </div>
    </figure>
  )
}
