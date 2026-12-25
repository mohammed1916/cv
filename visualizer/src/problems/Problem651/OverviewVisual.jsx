export default function OverviewVisual() {
  return (
    <figure className="ov651" aria-label="Build text with key presses">
      <style>{`
        .ov651 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov651 figcaption { font-weight: 600; color: var(--text); }
        .ov651-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov651-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov651-glow 2.4s ease-in-out infinite; }
        .ov651-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov651-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov651-pulse 2.4s ease-in-out infinite; }
        .ov651-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov651-arrow { color: var(--text-dim); animation: ov651-nudge 1.2s ease-in-out infinite; }
        .ov651-stage { display: flex; justify-content: center; }
        .ov651-svg { width: min(260px, 100%); height: auto; }
        .ov651-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov651-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov651-pulse 2.4s ease-in-out infinite; }
        .ov651-cell { fill: var(--surface2); stroke: var(--border); animation: ov651-fill 2.4s ease-in-out infinite; }
        .ov651-dot { fill: var(--primary); }
        @keyframes ov651-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov651-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov651-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov651-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov651 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Build text with key presses"}</figcaption>
      <div className="ov651-row" aria-label="Input">{["A", "A", "Copy", "Paste", "A"].map((t, i) => (<span key={i} className="ov651-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov651-flow">
        <span className="ov651-step">{"Press or copy-paste"}</span>
        <span className="ov651-arrow" aria-hidden="true">→</span>
        <span className="ov651-goal">{"Max A count"}</span>
      </div>
    </figure>
  )
}
