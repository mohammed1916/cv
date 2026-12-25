export default function OverviewVisual() {
  return (
    <figure className="ov749" aria-label="Contain virus regions">
      <style>{`
        .ov749 { display: grid; gap: 0.6rem; padding: 0.8rem; border: 1px solid var(--border); border-radius: 10px; background: var(--surface2); color: var(--text); font-size: 0.85rem; }
        .ov749 figcaption { font-weight: 600; color: var(--text); }
        .ov749-row { display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center; }
        .ov749-tok { padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border); animation: ov749-glow 2.4s ease-in-out infinite; }
        .ov749-flow { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .ov749-step { padding: 0.3rem 0.6rem; border-radius: 999px; background: var(--primary); color: var(--bg, #fff); animation: ov749-pulse 2.4s ease-in-out infinite; }
        .ov749-goal { padding: 0.3rem 0.6rem; border-radius: 999px; border: 2px solid var(--primary); color: var(--text); }
        .ov749-arrow { color: var(--text-dim); animation: ov749-nudge 1.2s ease-in-out infinite; }
        .ov749-stage { display: flex; justify-content: center; }
        .ov749-svg { width: min(260px, 100%); height: auto; }
        .ov749-edge { stroke: var(--border); stroke-width: 1.5; }
        .ov749-node { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; animation: ov749-pulse 2.4s ease-in-out infinite; }
        .ov749-cell { fill: var(--surface2); stroke: var(--border); animation: ov749-fill 2.4s ease-in-out infinite; }
        .ov749-dot { fill: var(--primary); }
        @keyframes ov749-glow { 0%, 100% { box-shadow: none; } 50% { box-shadow: 0 0 0 2px var(--primary); } }
        @keyframes ov749-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @keyframes ov749-nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(3px); } }
        @keyframes ov749-fill { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov749 * { animation: none !important; } }
      `}</style>
      <figcaption>{"Contain virus regions"}</figcaption>
      <div className="ov749-row" aria-label="Input">{["infected grid"].map((t, i) => (<span key={i} className="ov749-tok" style={{ animationDelay: `${i * 0.4}s` }}>{t}</span>))}</div>
      <div className="ov749-stage">
        <svg viewBox="0 0 98 92" className="ov749-svg" role="img" aria-hidden="true">
        <rect x="4" y="4" width="24" height="22" rx="3" className="ov749-cell" style={{ animationDelay: `${0*0.25}s` }} />
        <rect x="34" y="4" width="24" height="22" rx="3" className="ov749-cell" style={{ animationDelay: `${1*0.25}s` }} />
        <rect x="64" y="4" width="24" height="22" rx="3" className="ov749-cell" style={{ animationDelay: `${2*0.25}s` }} />
        <rect x="4" y="32" width="24" height="22" rx="3" className="ov749-cell" style={{ animationDelay: `${3*0.25}s` }} />
        <rect x="34" y="32" width="24" height="22" rx="3" className="ov749-cell" style={{ animationDelay: `${4*0.25}s` }} />
        <rect x="64" y="32" width="24" height="22" rx="3" className="ov749-cell" style={{ animationDelay: `${5*0.25}s` }} />
        <rect x="4" y="60" width="24" height="22" rx="3" className="ov749-cell" style={{ animationDelay: `${6*0.25}s` }} />
        <rect x="34" y="60" width="24" height="22" rx="3" className="ov749-cell" style={{ animationDelay: `${7*0.25}s` }} />
        <rect x="64" y="60" width="24" height="22" rx="3" className="ov749-cell" style={{ animationDelay: `${8*0.25}s` }} />
      </svg>
      </div>
      <div className="ov749-flow">
        <span className="ov749-step">{"Wall the worst region"}</span>
        <span className="ov749-arrow" aria-hidden="true">→</span>
        <span className="ov749-goal">{"Walls used"}</span>
      </div>
    </figure>
  )
}
