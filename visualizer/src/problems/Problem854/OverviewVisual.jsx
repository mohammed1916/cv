export default function OverviewVisual() {
  return (
    <figure className="ov854" aria-label="Swap to match strings">
      <style>{`
        .ov854 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov854 figcaption { font-weight: 600; color: var(--text); }
        .ov854-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov854-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov854-glow 2.4s ease-in-out infinite; }
        .ov854-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov854-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov854-pulse 2.4s ease-in-out infinite; }
        .ov854-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov854-arrow { color: var(--text-dim); animation: ov854-nudge 1.2s ease-in-out infinite; }
        .ov854-stage { display: flex; justify-content: center; }
        .ov854-svg { width: min(260px, 100%); height: auto; }
        .ov854-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov854-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov854-pulse 2.4s ease-in-out infinite; }
        .ov854-cell { fill: var(--surface2); stroke: var(--border); animation: ov854-fill 2.4s ease-in-out infinite; }
        .ov854-dot { fill: var(--primary); }
        @keyframes ov854-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov854-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov854-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov854-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov854 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Swap to match strings"}</figcaption>
      <div className="ov854-row" aria-label="Input">{["ab", "ba"].map((t, i) => (<span key={i} className="ov854-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov854-flow">
        <span className="ov854-step">{"Find mismatch pairs"}</span>
        <span className="ov854-arrow" aria-hidden="true">→</span>
        <span className="ov854-goal">{"Min swaps"}</span>
      </div>
    </figure>
  )
}
