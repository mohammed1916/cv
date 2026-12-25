export default function OverviewVisual() {
  return (
    <figure className="ov798" aria-label="Best array rotation">
      <style>{`
        .ov798 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov798 figcaption { font-weight: 600; color: var(--text); }
        .ov798-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov798-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov798-glow 2.4s ease-in-out infinite; }
        .ov798-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov798-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov798-pulse 2.4s ease-in-out infinite; }
        .ov798-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov798-arrow { color: var(--text-dim); animation: ov798-nudge 1.2s ease-in-out infinite; }
        .ov798-stage { display: flex; justify-content: center; }
        .ov798-svg { width: min(260px, 100%); height: auto; }
        .ov798-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov798-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov798-pulse 2.4s ease-in-out infinite; }
        .ov798-cell { fill: var(--surface2); stroke: var(--border); animation: ov798-fill 2.4s ease-in-out infinite; }
        .ov798-dot { fill: var(--primary); }
        @keyframes ov798-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov798-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov798-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov798-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov798 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Best array rotation"}</figcaption>
      <div className="ov798-row" aria-label="Input">{["2", "3", "1", "4", "0"].map((t, i) => (<span key={i} className="ov798-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov798-flow">
        <span className="ov798-step">{"Count elements in place"}</span>
        <span className="ov798-arrow" aria-hidden="true">→</span>
        <span className="ov798-goal">{"Best shift"}</span>
      </div>
    </figure>
  )
}
