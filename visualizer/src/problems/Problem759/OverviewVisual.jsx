export default function OverviewVisual() {
  return (
    <figure className="ov759" aria-label="Employee free time">
      <style>{`
        .ov759 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov759 figcaption { font-weight: 600; color: var(--text); }
        .ov759-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov759-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov759-glow 2.4s ease-in-out infinite; }
        .ov759-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov759-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov759-pulse 2.4s ease-in-out infinite; }
        .ov759-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov759-arrow { color: var(--text-dim); animation: ov759-nudge 1.2s ease-in-out infinite; }
        .ov759-stage { display: flex; justify-content: center; }
        .ov759-svg { width: min(260px, 100%); height: auto; }
        .ov759-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov759-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov759-pulse 2.4s ease-in-out infinite; }
        .ov759-cell { fill: var(--surface2); stroke: var(--border); animation: ov759-fill 2.4s ease-in-out infinite; }
        .ov759-dot { fill: var(--primary); }
        @keyframes ov759-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov759-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov759-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov759-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov759 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Employee free time"}</figcaption>
      <div className="ov759-row" aria-label="Input">{["busy lists"].map((t, i) => (<span key={i} className="ov759-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov759-flow">
        <span className="ov759-step">{"Merge busy spans"}</span>
        <span className="ov759-arrow" aria-hidden="true">→</span>
        <span className="ov759-goal">{"Free intervals"}</span>
      </div>
    </figure>
  )
}
