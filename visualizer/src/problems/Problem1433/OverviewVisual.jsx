export default function OverviewVisual() {
  return (
    <div className="ov1433" role="img" aria-label="Letters of two words are sorted; each letter of one word must beat the matching letter of the other">
      <style>{`
        .ov1433 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1433 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1433 .win { fill: var(--primary); opacity: .55; animation: ov1433-win 4.5s ease-in-out infinite; }
        .ov1433 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1433 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1433-win { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1433 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'abc'.split('').map((ch,i) => <g key={i}><rect className="c" x={14+i*40} y="14" width="34" height="26" rx="4" /><text x={31+i*40} y="27">{ch}</text></g>)}
        {'bcd'.split('').map((ch,i) => <g key={i}><rect className="win" x={14+i*40} y="56" width="34" height="26" rx="4" style={{animationDelay:`${i*.2}s`}} /><text x={31+i*40} y="69">{ch}</text></g>)}
        <text className="cap" x="14" y="100">Sorted: each letter of the second word must be at least the first's.</text>
      </svg>
    </div>
  )
}
