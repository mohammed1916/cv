export default function OverviewVisual() {
  return (
    <figure className="ov660" aria-label="Nth number with no 9">
      <style>{`
        .ov660 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov660 figcaption { font-weight: 600; color: var(--text); }
        .ov660-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov660-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov660-glow 2.4s ease-in-out infinite; }
        .ov660-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov660-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov660-pulse 2.4s ease-in-out infinite; }
        .ov660-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov660-arrow { color: var(--text-dim); animation: ov660-nudge 1.2s ease-in-out infinite; }
        .ov660-stage { display: flex; justify-content: center; }
        .ov660-svg { width: min(260px, 100%); height: auto; }
        .ov660-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov660-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov660-pulse 2.4s ease-in-out infinite; }
        .ov660-cell { fill: var(--surface2); stroke: var(--border); animation: ov660-fill 2.4s ease-in-out infinite; }
        .ov660-dot { fill: var(--primary); }
        @keyframes ov660-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov660-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov660-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov660-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov660 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Nth number with no 9"}</figcaption>
      <div className="ov660-row" aria-label="Input">{["1..8", "10..18"].map((t, i) => (<span key={i} className="ov660-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov660-flow">
        <span className="ov660-step">{"Skip any with a 9"}</span>
        <span className="ov660-arrow" aria-hidden="true">→</span>
        <span className="ov660-goal">{"nth number"}</span>
      </div>
    </figure>
  )
}
