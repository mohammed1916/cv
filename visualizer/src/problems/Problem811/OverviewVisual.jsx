export default function OverviewVisual() {
  return (
    <figure className="ov811" aria-label="Subdomain visit counts">
      <style>{`
        .ov811 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov811 figcaption { font-weight: 600; color: var(--text); }
        .ov811-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov811-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov811-glow 2.4s ease-in-out infinite; }
        .ov811-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov811-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov811-pulse 2.4s ease-in-out infinite; }
        .ov811-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov811-arrow { color: var(--text-dim); animation: ov811-nudge 1.2s ease-in-out infinite; }
        .ov811-stage { display: flex; justify-content: center; }
        .ov811-svg { width: min(260px, 100%); height: auto; }
        .ov811-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov811-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov811-pulse 2.4s ease-in-out infinite; }
        .ov811-cell { fill: var(--surface2); stroke: var(--border); animation: ov811-fill 2.4s ease-in-out infinite; }
        .ov811-dot { fill: var(--primary); }
        @keyframes ov811-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov811-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov811-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov811-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov811 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Subdomain visit counts"}</figcaption>
      <div className="ov811-row" aria-label="Input">{["9001 a.b.com"].map((t, i) => (<span key={i} className="ov811-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      
      <div className="ov811-flow">
        <span className="ov811-step">{"Add parent domains"}</span>
        <span className="ov811-arrow" aria-hidden="true">→</span>
        <span className="ov811-goal">{"Counts per domain"}</span>
      </div>
    </figure>
  )
}
