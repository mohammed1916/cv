export default function OverviewVisual() {
  return (
    <figure className="ov714" aria-label="Stock profit with fee">
      <style>{`
        .ov714 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov714 figcaption { font-weight: 600; color: var(--text); }
        .ov714-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov714-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov714-glow 2.4s ease-in-out infinite; }
        .ov714-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov714-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov714-pulse 2.4s ease-in-out infinite; }
        .ov714-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov714-arrow { color: var(--text-dim); animation: ov714-nudge 1.2s ease-in-out infinite; }
        .ov714-stage { display: flex; justify-content: center; }
        .ov714-svg { width: min(260px, 100%); height: auto; }
        .ov714-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov714-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov714-pulse 2.4s ease-in-out infinite; }
        .ov714-cell { fill: var(--surface2); stroke: var(--border); animation: ov714-fill 2.4s ease-in-out infinite; }
        .ov714-dot { fill: var(--primary); }
        @keyframes ov714-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov714-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov714-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov714-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov714 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Stock profit with fee"}</figcaption>
      <div className="ov714-row" aria-label="Input">{["1", "3", "2", "8", "4", "9"].map((t, i) => (<span key={i} className="ov714-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov714-flow">
        <span className="ov714-step">{"Buy low, sell high minus fee"}</span>
        <span className="ov714-arrow" aria-hidden="true">→</span>
        <span className="ov714-goal">{"Max profit"}</span>
      </div>
    </figure>
  )
}
