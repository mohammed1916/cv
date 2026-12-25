export default function OverviewVisual() {
  return (
    <div className="ov1347" role="img" aria-label="Two strings are compared letter by letter, counting how many letters must change to make the letter counts match">
      <style>{`
        .ov1347 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1347 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1347 .diff { fill: var(--primary); animation: ov1347-diff 3.5s ease-in-out infinite; }
        .ov1347 text { fill: var(--text); font-size: 13px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1347 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1347-diff { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1347 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {'anagram'.split('').map((ch,i) => <g key={'a'+i}><rect className="c" x={10+i*42} y="14" width="34" height="28" rx="4" /><text x={27+i*42} y="28">{ch}</text></g>)}
        {'mangrom'.split('').map((ch,i) => <g key={'b'+i}><rect className={i%3===0?'diff':'c'} x={10+i*42} y="60" width="34" height="28" rx="4" /><text x={27+i*42} y="74">{ch}</text></g>)}
        <text className="cap" x="10" y="112">Change letters so both strings have the same letter counts.</text>
      </svg>
    </div>
  )
}
