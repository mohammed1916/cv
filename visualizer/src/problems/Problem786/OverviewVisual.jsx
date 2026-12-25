export default function OverviewVisual() {
  return (
    <figure className="ov786" aria-label="Kth fraction from primes">
      <style>{`
        .ov786 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov786 figcaption { font-weight: 600; color: var(--text); }
        .ov786-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov786-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov786-glow 2.4s ease-in-out infinite; }
        .ov786-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov786-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov786-pulse 2.4s ease-in-out infinite; }
        .ov786-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov786-arrow { color: var(--text-dim); animation: ov786-nudge 1.2s ease-in-out infinite; }
        .ov786-stage { display: flex; justify-content: center; }
        .ov786-svg { width: min(260px, 100%); height: auto; }
        .ov786-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov786-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov786-pulse 2.4s ease-in-out infinite; }
        .ov786-cell { fill: var(--surface2); stroke: var(--border); animation: ov786-fill 2.4s ease-in-out infinite; }
        .ov786-dot { fill: var(--primary); }
        @keyframes ov786-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov786-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov786-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov786-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov786 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Kth fraction from primes"}</figcaption>
      <div className="ov786-row" aria-label="Input">{["1", "2", "3", "5", "k"].map((t, i) => (<span key={i} className="ov786-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov786-flow">
        <span className="ov786-step">{"Pick pairs in order"}</span>
        <span className="ov786-arrow" aria-hidden="true">→</span>
        <span className="ov786-goal">{"kth fraction"}</span>
      </div>
    </figure>
  )
}
