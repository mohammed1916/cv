export default function OverviewVisual() {
  return (
    <div className="ov1398" role="img" aria-label="Customers are sorted into bought A and B, then removed if they also bought C">
      <style>{`
        .ov1398 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1398 .set { fill: none; stroke: var(--border); stroke-width: 2; }
        .ov1398 .ab { fill: var(--primary); opacity: .25; animation: ov1398-keep 4s ease-in-out infinite; }
        .ov1398 .c { fill: var(--text-dim); opacity: .25; }
        .ov1398 text { fill: var(--text); font-size: 11px; dominant-baseline: middle; }
        .ov1398 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1398-keep { 0%,100% { opacity: .15; } 50% { opacity: .5; } }
        @media (prefers-reduced-motion: reduce) { .ov1398 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <circle className="set" cx="110" cy="60" r="50" /><circle className="set" cx="170" cy="60" r="50" /><circle className="set" cx="250" cy="60" r="44" />
        <text x="82" y="60">A</text><text x="200" y="60">B</text><text x="236" y="60">C</text>
        <text className="cap" x="14" y="124">Keep those in A and B, but not in C.</text>
      </svg>
    </div>
  )
}
