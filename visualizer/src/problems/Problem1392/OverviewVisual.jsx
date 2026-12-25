export default function OverviewVisual() {
  return (
    <div className="ov1392" role="img" aria-label="A string's prefix and suffix are compared; the longest prefix that also appears as a suffix, excluding the whole string, is highlighted">
      <style>{`
        .ov1392 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1392 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1392 .hit { fill: var(--primary); opacity: .45; animation: ov1392-match 4s ease-in-out infinite; }
        .ov1392 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1392 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1392-match { 0%,100% { opacity: .2; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1392 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        {'abcab'.split('').map((ch,i) => <g key={i}><rect className={i<2||i>=3?'hit':'c'} x={14+i*48} y="18" width="40" height="34" rx="5" /><text x={34+i*48} y="35">{ch}</text></g>)}
        <text className="cap" x="14" y="82">The longest prefix that is also a suffix, not the whole word.</text>
      </svg>
    </div>
  )
}
