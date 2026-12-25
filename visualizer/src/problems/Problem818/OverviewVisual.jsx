export default function OverviewVisual() {
  return (
    <figure className="ov818" aria-label="Race to target">
      <style>{`
        .ov818 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov818 figcaption { font-weight: 600; color: var(--text); }
        .ov818-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov818-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov818-glow 2.4s ease-in-out infinite; }
        .ov818-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov818-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov818-pulse 2.4s ease-in-out infinite; }
        .ov818-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov818-arrow { color: var(--text-dim); animation: ov818-nudge 1.2s ease-in-out infinite; }
        .ov818-stage { display: flex; justify-content: center; }
        .ov818-svg { width: min(260px, 100%); height: auto; }
        .ov818-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov818-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov818-pulse 2.4s ease-in-out infinite; }
        .ov818-cell { fill: var(--surface2); stroke: var(--border); animation: ov818-fill 2.4s ease-in-out infinite; }
        .ov818-dot { fill: var(--primary); }
        @keyframes ov818-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov818-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov818-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov818-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov818 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Race to target"}</figcaption>
      <div className="ov818-row" aria-label="Input">{["target 6"].map((t, i) => (<span key={i} className="ov818-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov818-flow">
        <span className="ov818-step">{"Accelerate or reverse"}</span>
        <span className="ov818-arrow" aria-hidden="true">→</span>
        <span className="ov818-goal">{"Fewest instructions"}</span>
      </div>
    </figure>
  )
}
