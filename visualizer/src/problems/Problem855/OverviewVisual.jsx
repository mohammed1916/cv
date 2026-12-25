export default function OverviewVisual() {
  return (
    <figure className="ov855" aria-label="Exam room seating">
      <style>{`
        .ov855 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov855 figcaption { font-weight: 600; color: var(--text); }
        .ov855-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov855-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov855-glow 2.4s ease-in-out infinite; }
        .ov855-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov855-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov855-pulse 2.4s ease-in-out infinite; }
        .ov855-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov855-arrow { color: var(--text-dim); animation: ov855-nudge 1.2s ease-in-out infinite; }
        .ov855-stage { display: flex; justify-content: center; }
        .ov855-svg { width: min(260px, 100%); height: auto; }
        .ov855-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov855-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov855-pulse 2.4s ease-in-out infinite; }
        .ov855-cell { fill: var(--surface2); stroke: var(--border); animation: ov855-fill 2.4s ease-in-out infinite; }
        .ov855-dot { fill: var(--primary); }
        @keyframes ov855-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov855-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov855-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov855-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov855 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Exam room seating"}</figcaption>
      <div className="ov855-row" aria-label="Input">{["seats", "leave"].map((t, i) => (<span key={i} className="ov855-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov855-flow">
        <span className="ov855-step">{"Maximise gap"}</span>
        <span className="ov855-arrow" aria-hidden="true">→</span>
        <span className="ov855-goal">{"Seat index"}</span>
      </div>
    </figure>
  )
}
