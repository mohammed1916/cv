export default function OverviewVisual() {
  return (
    <div className="ov1446" role="img" aria-label="A string is scanned; a run of the same letter grows and its length is kept if it is the longest so far">
      <style>{`
        .ov1446 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1446 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1446 .run { fill: var(--primary); opacity: .45; animation: ov1446-run 5s steps(1) infinite; }
        .ov1446 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1446 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1446-run { 0%,100% { opacity: .2; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1446 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'aabbbca'.split('').map((ch,i) => <g key={i}><rect className={i>=2&&i<=4?'run':'c'} x={14+i*42} y="20" width="36" height="34" rx="5" /><text x={32+i*42} y="37">{ch}</text></g>)}
        <text className="cap" x="14" y="86">Longest run of one repeated letter.</text>
      </svg>
    </div>
  )
}
