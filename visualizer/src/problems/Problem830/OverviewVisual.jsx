export default function OverviewVisual() {
  return (
    <figure className="ov830" aria-label="Large letter groups">
      <style>{`
        .ov830 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov830 figcaption { font-weight: 600; color: var(--text); }
        .ov830-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov830-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov830-glow 2.4s ease-in-out infinite; }
        .ov830-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov830-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov830-pulse 2.4s ease-in-out infinite; }
        .ov830-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov830-arrow { color: var(--text-dim); animation: ov830-nudge 1.2s ease-in-out infinite; }
        .ov830-stage { display: flex; justify-content: center; }
        .ov830-svg { width: min(260px, 100%); height: auto; }
        .ov830-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov830-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov830-pulse 2.4s ease-in-out infinite; }
        .ov830-cell { fill: var(--surface2); stroke: var(--border); animation: ov830-fill 2.4s ease-in-out infinite; }
        .ov830-dot { fill: var(--primary); }
        @keyframes ov830-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov830-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov830-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov830-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov830 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Large letter groups"}</figcaption>
      <div className="ov830-row" aria-label="Input">{["aaabbbcc"].map((t, i) => (<span key={i} className="ov830-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov830-flow">
        <span className="ov830-step">{"Find runs of 3+"}</span>
        <span className="ov830-arrow" aria-hidden="true">→</span>
        <span className="ov830-goal">{"Group spans"}</span>
      </div>
    </figure>
  )
}
