export default function OverviewVisual() {
  return (
    <div className="ov1334" role="img" aria-label="Cities linked by weighted roads; for each city count the neighbours within a distance threshold">
      <style>{`
        .ov1334 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1334 .e { stroke: var(--border); stroke-width: 2; }
        .ov1334 .near { stroke: var(--primary); stroke-width: 2.5; stroke-dasharray: 60; animation: ov1334-reach 4.5s ease-in-out infinite; }
        .ov1334 circle { fill: var(--surface2); stroke: var(--primary); }
        .ov1334 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1334 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: start; }
        @keyframes ov1334-reach { 0% { stroke-dashoffset: 60; } 60%,100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov1334 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <line className="e" x1="50" y1="40" x2="150" y2="30" /><line className="e" x1="150" y1="30" x2="250" y2="70" /><line className="e" x1="50" y1="40" x2="120" y2="110" />
        <line className="near" x1="50" y1="40" x2="150" y2="30" />
        <circle cx="50" cy="40" r="14" /><text x="50" y="40">A</text>
        <circle cx="150" cy="30" r="14" /><text x="150" y="30">B</text>
        <circle cx="250" cy="70" r="14" /><text x="250" y="70">C</text>
        <circle cx="120" cy="110" r="14" /><text x="120" y="110">D</text>
        <text className="cap" x="10" y="144">Count the cities reachable within the threshold; ties go to the larger index.</text>
      </svg>
    </div>
  )
}
