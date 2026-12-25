export default function OverviewVisual() {
  return (
    <figure className="ov775" aria-label="Local vs global inversions">
      <style>{`
        .ov775 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov775 figcaption { font-weight: 600; color: var(--text); }
        .ov775-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov775-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov775-glow 2.4s ease-in-out infinite; }
        .ov775-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov775-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov775-pulse 2.4s ease-in-out infinite; }
        .ov775-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov775-arrow { color: var(--text-dim); animation: ov775-nudge 1.2s ease-in-out infinite; }
        .ov775-stage { display: flex; justify-content: center; }
        .ov775-svg { width: min(260px, 100%); height: auto; }
        .ov775-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov775-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov775-pulse 2.4s ease-in-out infinite; }
        .ov775-cell { fill: var(--surface2); stroke: var(--border); animation: ov775-fill 2.4s ease-in-out infinite; }
        .ov775-dot { fill: var(--primary); }
        @keyframes ov775-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov775-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov775-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov775-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov775 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Local vs global inversions"}</figcaption>
      <div className="ov775-row" aria-label="Input">{["3", "1", "2"].map((t, i) => (<span key={i} className="ov775-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov775-flow">
        <span className="ov775-step">{"Compare inversion counts"}</span>
        <span className="ov775-arrow" aria-hidden="true">→</span>
        <span className="ov775-goal">{"Equal?"}</span>
      </div>
    </figure>
  )
}
