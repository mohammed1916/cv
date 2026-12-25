export default function OverviewVisual() {
  return (
    <figure className="ov1110" aria-label="Remove marked nodes from a tree; each cut-off child becomes the root of a new tree">
      <style>{`
        .ov1110 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1110 svg { width: 220px; height: 120px; overflow: visible; }
        .ov1110 line { stroke: var(--border); stroke-width: 2; }
        .ov1110 circle { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1110 .gone circle { fill: var(--primary); stroke: var(--primary); animation: ov1110-drop 3.6s ease-in-out infinite; }
        .ov1110 .new circle { stroke: var(--primary); }
        @keyframes ov1110-drop { 0%, 30% { opacity: 1 } 60%, 100% { opacity: .2 } }
        .ov1110 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1110 .gone circle { animation: none; opacity: .3 } }
      `}</style>
      <svg viewBox="0 0 220 120" role="img" aria-label="tree with a removed middle node">
        <line x1="110" y1="16" x2="55" y2="58" /><line x1="110" y1="16" x2="165" y2="58" />
        <line x1="55" y1="58" x2="30" y2="104" /><line x1="55" y1="58" x2="80" y2="104" />
        <circle cx="110" cy="16" r="12" />
        <g className="gone"><circle cx="55" cy="58" r="12" /></g>
        <circle cx="165" cy="58" r="12" />
        <g className="new"><circle cx="30" cy="104" r="12" /><circle cx="80" cy="104" r="12" /></g>
      </svg>
      <div className="note">deleting the middle node leaves its two children as separate trees</div>
    </figure>
  )
}
