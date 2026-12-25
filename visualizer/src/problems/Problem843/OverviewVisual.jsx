export default function OverviewVisual() {
  return (
    <figure className="ov843" aria-label="Guess secret word">
      <style>{`
        .ov843 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov843 figcaption { font-weight: 600; color: var(--text); }
        .ov843-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov843-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov843-glow 2.4s ease-in-out infinite; }
        .ov843-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov843-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov843-pulse 2.4s ease-in-out infinite; }
        .ov843-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov843-arrow { color: var(--text-dim); animation: ov843-nudge 1.2s ease-in-out infinite; }
        .ov843-stage { display: flex; justify-content: center; }
        .ov843-svg { width: min(260px, 100%); height: auto; }
        .ov843-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov843-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov843-pulse 2.4s ease-in-out infinite; }
        .ov843-cell { fill: var(--surface2); stroke: var(--border); animation: ov843-fill 2.4s ease-in-out infinite; }
        .ov843-dot { fill: var(--primary); }
        @keyframes ov843-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov843-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov843-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov843-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov843 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Guess secret word"}</figcaption>
      <div className="ov843-row" aria-label="Input">{["candidate words"].map((t, i) => (<span key={i} className="ov843-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov843-flow">
        <span className="ov843-step">{"Use match count"}</span>
        <span className="ov843-arrow" aria-hidden="true">→</span>
        <span className="ov843-goal">{"Secret found"}</span>
      </div>
    </figure>
  )
}
