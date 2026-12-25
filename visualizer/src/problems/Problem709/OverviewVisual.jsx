export default function OverviewVisual() {
  return (
    <figure className="ov709" aria-label="Lowercase letters">
      <style>{`
        .ov709 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov709 figcaption { font-weight: 600; color: var(--text); }
        .ov709-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov709-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov709-glow 2.4s ease-in-out infinite; }
        .ov709-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov709-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov709-pulse 2.4s ease-in-out infinite; }
        .ov709-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov709-arrow { color: var(--text-dim); animation: ov709-nudge 1.2s ease-in-out infinite; }
        .ov709-stage { display: flex; justify-content: center; }
        .ov709-svg { width: min(260px, 100%); height: auto; }
        .ov709-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov709-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov709-pulse 2.4s ease-in-out infinite; }
        .ov709-cell { fill: var(--surface2); stroke: var(--border); animation: ov709-fill 2.4s ease-in-out infinite; }
        .ov709-dot { fill: var(--primary); }
        @keyframes ov709-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov709-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov709-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov709-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov709 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Lowercase letters"}</figcaption>
      <div className="ov709-row" aria-label="Input">{["H", "e", "L", "L", "o"].map((t, i) => (<span key={i} className="ov709-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov709-flow">
        <span className="ov709-step">{"Shift capitals only"}</span>
        <span className="ov709-arrow" aria-hidden="true">→</span>
        <span className="ov709-goal">{"Lowercase text"}</span>
      </div>
    </figure>
  )
}
