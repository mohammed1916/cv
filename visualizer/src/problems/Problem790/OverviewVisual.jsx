export default function OverviewVisual() {
  return (
    <figure className="ov790" aria-label="Domino tromino tilings">
      <style>{`
        .ov790 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov790 figcaption { font-weight: 600; color: var(--text); }
        .ov790-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov790-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov790-glow 2.4s ease-in-out infinite; }
        .ov790-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov790-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov790-pulse 2.4s ease-in-out infinite; }
        .ov790-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov790-arrow { color: var(--text-dim); animation: ov790-nudge 1.2s ease-in-out infinite; }
        .ov790-stage { display: flex; justify-content: center; }
        .ov790-svg { width: min(260px, 100%); height: auto; }
        .ov790-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov790-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov790-pulse 2.4s ease-in-out infinite; }
        .ov790-cell { fill: var(--surface2); stroke: var(--border); animation: ov790-fill 2.4s ease-in-out infinite; }
        .ov790-dot { fill: var(--primary); }
        @keyframes ov790-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov790-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov790-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov790-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov790 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Domino tromino tilings"}</figcaption>
      <div className="ov790-row" aria-label="Input">{["board 2 by n"].map((t, i) => (<span key={i} className="ov790-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov790-flow">
        <span className="ov790-step">{"Extend tilings"}</span>
        <span className="ov790-arrow" aria-hidden="true">→</span>
        <span className="ov790-goal">{"Count mod p"}</span>
      </div>
    </figure>
  )
}
