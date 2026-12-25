export default function OverviewVisual() {
  return (
    <div className="ov1328" role="img" aria-label="A word becomes not a palindrome by changing the first non-a letter to a, making it as small as possible">
      <style>{`
        .ov1328 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1328 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1328 .chg { fill: var(--primary); animation: ov1328-chg 4s steps(1) infinite; }
        .ov1328 text { fill: var(--text); font-size: 14px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1328 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1328-chg { 0%,50% { opacity: .3; } 51%,100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1328 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        {'abccba'.split('').map((ch,i) => <g key={i}><rect className={i===0?'chg':'c'} x={20+i*46} y="18" width="38" height="36" rx="5" /><text x={39+i*46} y="36">{i===0?'a':ch}</text></g>)}
        <text className="cap" x="20" y="88">Change one letter so the word is no longer a palindrome.</text>
        <text className="cap" x="20" y="106">Pick the change that makes the result smallest.</text>
      </svg>
    </div>
  )
}
