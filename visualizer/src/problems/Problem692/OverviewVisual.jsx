export default function OverviewVisual() {
  return (
    <figure className="ov692" aria-label="K most frequent words">
      <style>{`
        .ov692 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov692 figcaption { font-weight: 600; color: var(--text); }
        .ov692-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov692-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov692-glow 2.4s ease-in-out infinite; }
        .ov692-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov692-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov692-pulse 2.4s ease-in-out infinite; }
        .ov692-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov692-arrow { color: var(--text-dim); animation: ov692-nudge 1.2s ease-in-out infinite; }
        .ov692-stage { display: flex; justify-content: center; }
        .ov692-svg { width: min(260px, 100%); height: auto; }
        .ov692-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov692-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov692-pulse 2.4s ease-in-out infinite; }
        .ov692-cell { fill: var(--surface2); stroke: var(--border); animation: ov692-fill 2.4s ease-in-out infinite; }
        .ov692-dot { fill: var(--primary); }
        @keyframes ov692-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov692-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov692-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov692-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov692 * { animation: none !important; } }
      `}</style>
      <figcaption>{"K most frequent words"}</figcaption>
      <div className="ov692-row" aria-label="Input">{["i", "love", "leetcode"].map((t, i) => (<span key={i} className="ov692-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov692-flow">
        <span className="ov692-step">{"Count and sort ties"}</span>
        <span className="ov692-arrow" aria-hidden="true">→</span>
        <span className="ov692-goal">{"Top k words"}</span>
      </div>
    </figure>
  )
}
