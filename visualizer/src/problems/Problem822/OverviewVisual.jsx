export default function OverviewVisual() {
  return (
    <figure className="ov822" aria-label="Good integer flip">
      <style>{`
        .ov822 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov822 figcaption { font-weight: 600; color: var(--text); }
        .ov822-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov822-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov822-glow 2.4s ease-in-out infinite; }
        .ov822-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov822-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov822-pulse 2.4s ease-in-out infinite; }
        .ov822-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov822-arrow { color: var(--text-dim); animation: ov822-nudge 1.2s ease-in-out infinite; }
        .ov822-stage { display: flex; justify-content: center; }
        .ov822-svg { width: min(260px, 100%); height: auto; }
        .ov822-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov822-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov822-pulse 2.4s ease-in-out infinite; }
        .ov822-cell { fill: var(--surface2); stroke: var(--border); animation: ov822-fill 2.4s ease-in-out infinite; }
        .ov822-dot { fill: var(--primary); }
        @keyframes ov822-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov822-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov822-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov822-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov822 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Good integer flip"}</figcaption>
      <div className="ov822-row" aria-label="Input">{["cards front and back"].map((t, i) => (<span key={i} className="ov822-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov822-flow">
        <span className="ov822-step">{"Flip chosen cards"}</span>
        <span className="ov822-arrow" aria-hidden="true">→</span>
        <span className="ov822-goal">{"Smallest missing"}</span>
      </div>
    </figure>
  )
}
