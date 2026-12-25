export default function OverviewVisual() {
  return (
    <div className="ov1397" role="img" aria-label="Letters are built one at a time, and any string containing a forbidden piece is rejected while the rest are counted">
      <style>{`
        .ov1397 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1397 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1397 .bad { fill: var(--text-dim); opacity: .5; animation: ov1397-bad 4s ease-in-out infinite; }
        .ov1397 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1397 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1397-bad { 0%,100% { opacity: .2; } 50% { opacity: .8; } }
        @media (prefers-reduced-motion: reduce) { .ov1397 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'abba'.split('').map((ch,i) => <g key={i}><rect className={i>=1&&i<=2?'bad':'c'} x={14+i*46} y="20" width="38" height="34" rx="5" /><text x={33+i*46} y="37">{ch}</text></g>)}
        <text className="cap" x="14" y="86">Count strings of this length that never contain the forbidden piece.</text>
      </svg>
    </div>
  )
}
