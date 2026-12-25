export default function OverviewVisual() {
  return (
    <figure className="ov744" aria-label="Next greatest letter">
      <style>{`
        .ov744 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov744 figcaption { font-weight: 600; color: var(--text); }
        .ov744-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov744-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov744-glow 2.4s ease-in-out infinite; }
        .ov744-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov744-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov744-pulse 2.4s ease-in-out infinite; }
        .ov744-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov744-arrow { color: var(--text-dim); animation: ov744-nudge 1.2s ease-in-out infinite; }
        .ov744-stage { display: flex; justify-content: center; }
        .ov744-svg { width: min(260px, 100%); height: auto; }
        .ov744-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov744-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov744-pulse 2.4s ease-in-out infinite; }
        .ov744-cell { fill: var(--surface2); stroke: var(--border); animation: ov744-fill 2.4s ease-in-out infinite; }
        .ov744-dot { fill: var(--primary); }
        @keyframes ov744-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov744-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov744-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov744-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov744 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Next greatest letter"}</figcaption>
      <div className="ov744-row" aria-label="Input">{["c", "f", "j", "target a"].map((t, i) => (<span key={i} className="ov744-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov744-flow">
        <span className="ov744-step">{"Scan for next letter"}</span>
        <span className="ov744-arrow" aria-hidden="true">→</span>
        <span className="ov744-goal">{"Next letter"}</span>
      </div>
    </figure>
  )
}
