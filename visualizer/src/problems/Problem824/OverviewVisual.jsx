export default function OverviewVisual() {
  return (
    <figure className="ov824" aria-label="Goat Latin">
      <style>{`
        .ov824 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov824 figcaption { font-weight: 600; color: var(--text); }
        .ov824-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov824-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov824-glow 2.4s ease-in-out infinite; }
        .ov824-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov824-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov824-pulse 2.4s ease-in-out infinite; }
        .ov824-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov824-arrow { color: var(--text-dim); animation: ov824-nudge 1.2s ease-in-out infinite; }
        .ov824-stage { display: flex; justify-content: center; }
        .ov824-svg { width: min(260px, 100%); height: auto; }
        .ov824-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov824-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov824-pulse 2.4s ease-in-out infinite; }
        .ov824-cell { fill: var(--surface2); stroke: var(--border); animation: ov824-fill 2.4s ease-in-out infinite; }
        .ov824-dot { fill: var(--primary); }
        @keyframes ov824-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov824-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov824-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov824-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov824 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Goat Latin"}</figcaption>
      <div className="ov824-row" aria-label="Input">{["I", "speak", "Goat", "Latin"].map((t, i) => (<span key={i} className="ov824-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov824-flow">
        <span className="ov824-step">{"Move letter and add suffix"}</span>
        <span className="ov824-arrow" aria-hidden="true">→</span>
        <span className="ov824-goal">{"Converted sentence"}</span>
      </div>
    </figure>
  )
}
