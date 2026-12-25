export default function OverviewVisual() {
  return (
    <figure className="ov1145" aria-label="In a tree colouring game, check whether the second player can pick a node that guarantees a win">
      <style>{`
        .ov1145 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1145 svg { width: 220px; height: 120px; overflow: visible; }
        .ov1145 line { stroke: var(--border); stroke-width: 2; }
        .ov1145 circle { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1145 .p1 circle { fill: #2563eb; stroke: #2563eb; }
        .ov1145 .side circle { animation: ov1145-blink 3.6s ease-in-out infinite; stroke: var(--primary); }
        .ov1145 .side circle:nth-of-type(2) { animation-delay: .6s; }
        @keyframes ov1145-blink { 0%, 100% { opacity: .4 } 50% { opacity: 1 } }
        .ov1145 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1145 .side circle { animation: none } }
      `}</style>
      <svg viewBox="0 0 220 120" role="img" aria-label="small tree with a chosen node">
        <line x1="110" y1="16" x2="55" y2="60" /><line x1="110" y1="16" x2="165" y2="60" />
        <line x1="55" y1="60" x2="30" y2="104" /><line x1="55" y1="60" x2="80" y2="104" />
        <circle className="p1" cx="110" cy="16" r="12" />
        <g className="side"><circle cx="55" cy="60" r="12" /><circle cx="165" cy="60" r="12" /></g>
        <circle cx="30" cy="104" r="12" /><circle cx="80" cy="104" r="12" />
      </svg>
      <div className="note">the second player colours one node; the winning check looks at the sizes of the cut-off parts</div>
    </figure>
  )
}
