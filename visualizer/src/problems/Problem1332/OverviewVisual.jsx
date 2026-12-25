export default function OverviewVisual() {
  return (
    <div className="ov1332" role="img" aria-label="A string of two letters can be emptied in one move by removing all of one letter subsequence, since each move removes a palindrome">
      <style>{`
        .ov1332 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1332 .a { fill: var(--primary); }
        .ov1332 .b { fill: var(--text-dim); }
        .ov1332 .gone { animation: ov1332-gone 4s ease-in-out infinite; }
        .ov1332 text { fill: var(--text); font-size: 13px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1332 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1332-gone { 0%,100% { opacity: 1; } 50% { opacity: .1; } }
        @media (prefers-reduced-motion: reduce) { .ov1332 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'abbaab'.split('').map((ch,i) => <g key={i} className={i%2? 'gone':''}><rect className={ch==='a'?'a':'b'} x={20+i*46} y="18" width="34" height="34" rx="6" opacity=".5" /><text x={37+i*46} y="35">{ch}</text></g>)}
        <text className="cap" x="20" y="88">A palindrome subsequence can be removed in one move.</text>
        <text className="cap" x="20" y="104">Count the fewest moves to empty the string.</text>
      </svg>
    </div>
  )
}
