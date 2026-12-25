export default function OverviewVisual() {
  return (
    <figure className="ov780" aria-label="Reach point by additions">
      <style>{`
        .ov780 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov780 figcaption { font-weight: 600; color: var(--text); }
        .ov780-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov780-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov780-glow 2.4s ease-in-out infinite; }
        .ov780-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov780-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov780-pulse 2.4s ease-in-out infinite; }
        .ov780-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov780-arrow { color: var(--text-dim); animation: ov780-nudge 1.2s ease-in-out infinite; }
        .ov780-stage { display: flex; justify-content: center; }
        .ov780-svg { width: min(260px, 100%); height: auto; }
        .ov780-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov780-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov780-pulse 2.4s ease-in-out infinite; }
        .ov780-cell { fill: var(--surface2); stroke: var(--border); animation: ov780-fill 2.4s ease-in-out infinite; }
        .ov780-dot { fill: var(--primary); }
        @keyframes ov780-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov780-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov780-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov780-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov780 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Reach point by additions"}</figcaption>
      <div className="ov780-row" aria-label="Input">{["start", "target"].map((t, i) => (<span key={i} className="ov780-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov780-flow">
        <span className="ov780-step">{"Work backwards"}</span>
        <span className="ov780-arrow" aria-hidden="true">→</span>
        <span className="ov780-goal">{"Reachable?"}</span>
      </div>
    </figure>
  )
}
