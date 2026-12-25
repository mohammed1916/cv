export default function OverviewVisual() {
  return (
    <figure className="ov678" aria-label="Brackets with wild stars">
      <style>{`
        .ov678 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov678 figcaption { font-weight: 600; color: var(--text); }
        .ov678-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov678-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov678-glow 2.4s ease-in-out infinite; }
        .ov678-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov678-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov678-pulse 2.4s ease-in-out infinite; }
        .ov678-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov678-arrow { color: var(--text-dim); animation: ov678-nudge 1.2s ease-in-out infinite; }
        .ov678-stage { display: flex; justify-content: center; }
        .ov678-svg { width: min(260px, 100%); height: auto; }
        .ov678-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov678-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov678-pulse 2.4s ease-in-out infinite; }
        .ov678-cell { fill: var(--surface2); stroke: var(--border); animation: ov678-fill 2.4s ease-in-out infinite; }
        .ov678-dot { fill: var(--primary); }
        @keyframes ov678-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov678-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov678-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov678-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov678 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Brackets with wild stars"}</figcaption>
      <div className="ov678-row" aria-label="Input">{["( * ) ) ("].map((t, i) => (<span key={i} className="ov678-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov678-flow">
        <span className="ov678-step">{"Track open range"}</span>
        <span className="ov678-arrow" aria-hidden="true">→</span>
        <span className="ov678-goal">{"Valid?"}</span>
      </div>
    </figure>
  )
}
