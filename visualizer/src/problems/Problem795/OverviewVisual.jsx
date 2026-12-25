export default function OverviewVisual() {
  return (
    <figure className="ov795" aria-label="Subarrays with bounded max">
      <style>{`
        .ov795 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov795 figcaption { font-weight: 600; color: var(--text); }
        .ov795-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov795-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov795-glow 2.4s ease-in-out infinite; }
        .ov795-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov795-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov795-pulse 2.4s ease-in-out infinite; }
        .ov795-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov795-arrow { color: var(--text-dim); animation: ov795-nudge 1.2s ease-in-out infinite; }
        .ov795-stage { display: flex; justify-content: center; }
        .ov795-svg { width: min(260px, 100%); height: auto; }
        .ov795-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov795-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov795-pulse 2.4s ease-in-out infinite; }
        .ov795-cell { fill: var(--surface2); stroke: var(--border); animation: ov795-fill 2.4s ease-in-out infinite; }
        .ov795-dot { fill: var(--primary); }
        @keyframes ov795-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov795-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov795-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov795-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov795 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Subarrays with bounded max"}</figcaption>
      <div className="ov795-row" aria-label="Input">{["2", "1", "4", "3"].map((t, i) => (<span key={i} className="ov795-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov795-flow">
        <span className="ov795-step">{"Count valid ends"}</span>
        <span className="ov795-arrow" aria-hidden="true">→</span>
        <span className="ov795-goal">{"Count"}</span>
      </div>
    </figure>
  )
}
