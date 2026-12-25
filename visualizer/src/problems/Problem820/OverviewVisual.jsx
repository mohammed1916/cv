export default function OverviewVisual() {
  return (
    <figure className="ov820" aria-label="Short encoding of words">
      <style>{`
        .ov820 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov820 figcaption { font-weight: 600; color: var(--text); }
        .ov820-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov820-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov820-glow 2.4s ease-in-out infinite; }
        .ov820-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov820-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov820-pulse 2.4s ease-in-out infinite; }
        .ov820-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov820-arrow { color: var(--text-dim); animation: ov820-nudge 1.2s ease-in-out infinite; }
        .ov820-stage { display: flex; justify-content: center; }
        .ov820-svg { width: min(260px, 100%); height: auto; }
        .ov820-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov820-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov820-pulse 2.4s ease-in-out infinite; }
        .ov820-cell { fill: var(--surface2); stroke: var(--border); animation: ov820-fill 2.4s ease-in-out infinite; }
        .ov820-dot { fill: var(--primary); }
        @keyframes ov820-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov820-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov820-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov820-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov820 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Short encoding of words"}</figcaption>
      <div className="ov820-row" aria-label="Input">{["words ending with #"].map((t, i) => (<span key={i} className="ov820-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov820-flow">
        <span className="ov820-step">{"Drop suffixes"}</span>
        <span className="ov820-arrow" aria-hidden="true">→</span>
        <span className="ov820-goal">{"Encoded length"}</span>
      </div>
    </figure>
  )
}
