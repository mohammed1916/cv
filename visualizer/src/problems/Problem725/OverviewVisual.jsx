export default function OverviewVisual() {
  return (
    <figure className="ov725" aria-label="Split linked list into parts">
      <style>{`
        .ov725 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov725 figcaption { font-weight: 600; color: var(--text); }
        .ov725-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov725-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov725-glow 2.4s ease-in-out infinite; }
        .ov725-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov725-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov725-pulse 2.4s ease-in-out infinite; }
        .ov725-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov725-arrow { color: var(--text-dim); animation: ov725-nudge 1.2s ease-in-out infinite; }
        .ov725-stage { display: flex; justify-content: center; }
        .ov725-svg { width: min(260px, 100%); height: auto; }
        .ov725-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov725-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov725-pulse 2.4s ease-in-out infinite; }
        .ov725-cell { fill: var(--surface2); stroke: var(--border); animation: ov725-fill 2.4s ease-in-out infinite; }
        .ov725-dot { fill: var(--primary); }
        @keyframes ov725-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov725-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov725-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov725-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov725 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Split linked list into parts"}</figcaption>
      <div className="ov725-row" aria-label="Input">{["nodes", "k parts"].map((t, i) => (<span key={i} className="ov725-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov725-flow">
        <span className="ov725-step">{"Cut sizes differ by one"}</span>
        <span className="ov725-arrow" aria-hidden="true">→</span>
        <span className="ov725-goal">{"k parts"}</span>
      </div>
    </figure>
  )
}
