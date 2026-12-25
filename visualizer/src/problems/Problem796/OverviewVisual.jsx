export default function OverviewVisual() {
  return (
    <figure className="ov796" aria-label="String rotation check">
      <style>{`
        .ov796 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov796 figcaption { font-weight: 600; color: var(--text); }
        .ov796-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov796-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov796-glow 2.4s ease-in-out infinite; }
        .ov796-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov796-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov796-pulse 2.4s ease-in-out infinite; }
        .ov796-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov796-arrow { color: var(--text-dim); animation: ov796-nudge 1.2s ease-in-out infinite; }
        .ov796-stage { display: flex; justify-content: center; }
        .ov796-svg { width: min(260px, 100%); height: auto; }
        .ov796-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov796-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov796-pulse 2.4s ease-in-out infinite; }
        .ov796-cell { fill: var(--surface2); stroke: var(--border); animation: ov796-fill 2.4s ease-in-out infinite; }
        .ov796-dot { fill: var(--primary); }
        @keyframes ov796-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov796-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov796-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov796-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov796 * { animation: none !important; } }
      `}</style>
      <figcaption>{"String rotation check"}</figcaption>
      <div className="ov796-row" aria-label="Input">{["abcde", "cdeab"].map((t, i) => (<span key={i} className="ov796-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov796-flow">
        <span className="ov796-step">{"Shift and compare"}</span>
        <span className="ov796-arrow" aria-hidden="true">→</span>
        <span className="ov796-goal">{"Yes or no"}</span>
      </div>
    </figure>
  )
}
