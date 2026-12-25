export default function OverviewVisual() {
  return (
    <div className="ov1427" role="img" aria-label="A string is shifted left or right in turn; each shift moves the whole string by the given amount">
      <style>{`
        .ov1427 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1427 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1427 .slide { animation: ov1427-shift 6s ease-in-out infinite; }
        .ov1427 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1427 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1427-shift { 0%,30% { transform: translateX(0); } 40%,70% { transform: translateX(36px); } 80%,100% { transform: translateX(0); } }
        @media (prefers-reduced-motion: reduce) { .ov1427 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        <g className="slide">{'abcdef'.split('').map((ch,i) => <g key={i}><rect className="c" x={14+i*44} y="20" width="36" height="34" rx="5" /><text x={32+i*44} y="37">{ch}</text></g>)}</g>
        <text className="cap" x="14" y="86">Apply each shift in order; the string moves as a whole.</text>
      </svg>
    </div>
  )
}
