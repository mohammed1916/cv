export default function OverviewVisual() {
  return (
    <figure className="ov821" aria-label="Distance to char">
      <style>{`
        .ov821 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov821 figcaption { font-weight: 600; color: var(--text); }
        .ov821-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov821-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov821-glow 2.4s ease-in-out infinite; }
        .ov821-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov821-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov821-pulse 2.4s ease-in-out infinite; }
        .ov821-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov821-arrow { color: var(--text-dim); animation: ov821-nudge 1.2s ease-in-out infinite; }
        .ov821-stage { display: flex; justify-content: center; }
        .ov821-svg { width: min(260px, 100%); height: auto; }
        .ov821-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov821-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov821-pulse 2.4s ease-in-out infinite; }
        .ov821-cell { fill: var(--surface2); stroke: var(--border); animation: ov821-fill 2.4s ease-in-out infinite; }
        .ov821-dot { fill: var(--primary); }
        @keyframes ov821-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov821-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov821-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov821-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov821 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Distance to char"}</figcaption>
      <div className="ov821-row" aria-label="Input">{["loveleetcode", "e"].map((t, i) => (<span key={i} className="ov821-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov821-flow">
        <span className="ov821-step">{"Scan left and right"}</span>
        <span className="ov821-arrow" aria-hidden="true">→</span>
        <span className="ov821-goal">{"Distance list"}</span>
      </div>
    </figure>
  )
}
