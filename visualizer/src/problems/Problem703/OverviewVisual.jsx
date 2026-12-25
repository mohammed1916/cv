export default function OverviewVisual() {
  return (
    <figure className="ov703" aria-label="Kth largest in stream">
      <style>{`
        .ov703 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov703 figcaption { font-weight: 600; color: var(--text); }
        .ov703-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov703-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov703-glow 2.4s ease-in-out infinite; }
        .ov703-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov703-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov703-pulse 2.4s ease-in-out infinite; }
        .ov703-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov703-arrow { color: var(--text-dim); animation: ov703-nudge 1.2s ease-in-out infinite; }
        .ov703-stage { display: flex; justify-content: center; }
        .ov703-svg { width: min(260px, 100%); height: auto; }
        .ov703-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov703-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov703-pulse 2.4s ease-in-out infinite; }
        .ov703-cell { fill: var(--surface2); stroke: var(--border); animation: ov703-fill 2.4s ease-in-out infinite; }
        .ov703-dot { fill: var(--primary); }
        @keyframes ov703-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov703-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov703-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov703-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov703 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Kth largest in stream"}</figcaption>
      <div className="ov703-row" aria-label="Input">{["stream values"].map((t, i) => (<span key={i} className="ov703-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov703-flow">
        <span className="ov703-step">{"Keep a small heap"}</span>
        <span className="ov703-arrow" aria-hidden="true">→</span>
        <span className="ov703-goal">{"Kth largest"}</span>
      </div>
    </figure>
  )
}
