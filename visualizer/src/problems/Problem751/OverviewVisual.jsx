export default function OverviewVisual() {
  return (
    <figure className="ov751" aria-label="Cover IP range with CIDR">
      <style>{`
        .ov751 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov751 figcaption { font-weight: 600; color: var(--text); }
        .ov751-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov751-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov751-glow 2.4s ease-in-out infinite; }
        .ov751-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov751-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov751-pulse 2.4s ease-in-out infinite; }
        .ov751-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov751-arrow { color: var(--text-dim); animation: ov751-nudge 1.2s ease-in-out infinite; }
        .ov751-stage { display: flex; justify-content: center; }
        .ov751-svg { width: min(260px, 100%); height: auto; }
        .ov751-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov751-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov751-pulse 2.4s ease-in-out infinite; }
        .ov751-cell { fill: var(--surface2); stroke: var(--border); animation: ov751-fill 2.4s ease-in-out infinite; }
        .ov751-dot { fill: var(--primary); }
        @keyframes ov751-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov751-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov751-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov751-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov751 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Cover IP range with CIDR"}</figcaption>
      <div className="ov751-row" aria-label="Input">{["range start to end"].map((t, i) => (<span key={i} className="ov751-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov751-flow">
        <span className="ov751-step">{"Take largest aligned block"}</span>
        <span className="ov751-arrow" aria-hidden="true">→</span>
        <span className="ov751-goal">{"Block list"}</span>
      </div>
    </figure>
  )
}
