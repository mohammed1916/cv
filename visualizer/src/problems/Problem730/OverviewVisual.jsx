export default function OverviewVisual() {
  return (
    <figure className="ov730" aria-label="Distinct palindromic subseq">
      <style>{`
        .ov730 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov730 figcaption { font-weight: 600; color: var(--text); }
        .ov730-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov730-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov730-glow 2.4s ease-in-out infinite; }
        .ov730-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov730-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov730-pulse 2.4s ease-in-out infinite; }
        .ov730-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov730-arrow { color: var(--text-dim); animation: ov730-nudge 1.2s ease-in-out infinite; }
        .ov730-stage { display: flex; justify-content: center; }
        .ov730-svg { width: min(260px, 100%); height: auto; }
        .ov730-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov730-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov730-pulse 2.4s ease-in-out infinite; }
        .ov730-cell { fill: var(--surface2); stroke: var(--border); animation: ov730-fill 2.4s ease-in-out infinite; }
        .ov730-dot { fill: var(--primary); }
        @keyframes ov730-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov730-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov730-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov730-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov730 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Distinct palindromic subseq"}</figcaption>
      <div className="ov730-row" aria-label="Input">{["a", "b", "c", "b", "a"].map((t, i) => (<span key={i} className="ov730-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov730-flow">
        <span className="ov730-step">{"Count inner matches"}</span>
        <span className="ov730-arrow" aria-hidden="true">→</span>
        <span className="ov730-goal">{"Distinct count"}</span>
      </div>
    </figure>
  )
}
