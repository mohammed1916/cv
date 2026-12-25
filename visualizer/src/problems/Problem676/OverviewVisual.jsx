export default function OverviewVisual() {
  return (
    <figure className="ov676" aria-label="One-letter change to word">
      <style>{`
        .ov676 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov676 figcaption { font-weight: 600; color: var(--text); }
        .ov676-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov676-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov676-glow 2.4s ease-in-out infinite; }
        .ov676-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov676-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov676-pulse 2.4s ease-in-out infinite; }
        .ov676-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov676-arrow { color: var(--text-dim); animation: ov676-nudge 1.2s ease-in-out infinite; }
        .ov676-stage { display: flex; justify-content: center; }
        .ov676-svg { width: min(260px, 100%); height: auto; }
        .ov676-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov676-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov676-pulse 2.4s ease-in-out infinite; }
        .ov676-cell { fill: var(--surface2); stroke: var(--border); animation: ov676-fill 2.4s ease-in-out infinite; }
        .ov676-dot { fill: var(--primary); }
        @keyframes ov676-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov676-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov676-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov676-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov676 * { animation: none !important; } }
      `}</style>
      <figcaption>{"One-letter change to word"}</figcaption>
      <div className="ov676-row" aria-label="Input">{["hot", "hit", "cot"].map((t, i) => (<span key={i} className="ov676-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov676-flow">
        <span className="ov676-step">{"Swap one letter at a time"}</span>
        <span className="ov676-arrow" aria-hidden="true">→</span>
        <span className="ov676-goal">{"Connected?"}</span>
      </div>
    </figure>
  )
}
