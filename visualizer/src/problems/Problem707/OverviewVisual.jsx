export default function OverviewVisual() {
  return (
    <figure className="ov707" aria-label="Singly linked list by index">
      <style>{`
        .ov707 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov707 figcaption { font-weight: 600; color: var(--text); }
        .ov707-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov707-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov707-glow 2.4s ease-in-out infinite; }
        .ov707-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov707-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov707-pulse 2.4s ease-in-out infinite; }
        .ov707-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov707-arrow { color: var(--text-dim); animation: ov707-nudge 1.2s ease-in-out infinite; }
        .ov707-stage { display: flex; justify-content: center; }
        .ov707-svg { width: min(260px, 100%); height: auto; }
        .ov707-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov707-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov707-pulse 2.4s ease-in-out infinite; }
        .ov707-cell { fill: var(--surface2); stroke: var(--border); animation: ov707-fill 2.4s ease-in-out infinite; }
        .ov707-dot { fill: var(--primary); }
        @keyframes ov707-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov707-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov707-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov707-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov707 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Singly linked list by index"}</figcaption>
      <div className="ov707-row" aria-label="Input">{["nodes in chain"].map((t, i) => (<span key={i} className="ov707-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov707-flow">
        <span className="ov707-step">{"Walk to index"}</span>
        <span className="ov707-arrow" aria-hidden="true">→</span>
        <span className="ov707-goal">{"Updated list"}</span>
      </div>
    </figure>
  )
}
