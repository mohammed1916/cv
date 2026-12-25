export default function OverviewVisual() {
  return (
    <figure className="ov732" aria-label="Max concurrent bookings">
      <style>{`
        .ov732 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov732 figcaption { font-weight: 600; color: var(--text); }
        .ov732-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov732-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov732-glow 2.4s ease-in-out infinite; }
        .ov732-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov732-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov732-pulse 2.4s ease-in-out infinite; }
        .ov732-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov732-arrow { color: var(--text-dim); animation: ov732-nudge 1.2s ease-in-out infinite; }
        .ov732-stage { display: flex; justify-content: center; }
        .ov732-svg { width: min(260px, 100%); height: auto; }
        .ov732-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov732-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov732-pulse 2.4s ease-in-out infinite; }
        .ov732-cell { fill: var(--surface2); stroke: var(--border); animation: ov732-fill 2.4s ease-in-out infinite; }
        .ov732-dot { fill: var(--primary); }
        @keyframes ov732-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov732-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov732-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov732-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov732 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Max concurrent bookings"}</figcaption>
      <div className="ov732-row" aria-label="Input">{["ranges added"].map((t, i) => (<span key={i} className="ov732-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov732-flow">
        <span className="ov732-step">{"Track running overlap"}</span>
        <span className="ov732-arrow" aria-hidden="true">→</span>
        <span className="ov732-goal">{"Max so far"}</span>
      </div>
    </figure>
  )
}
