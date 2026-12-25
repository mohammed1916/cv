export default function OverviewVisual() {
  return (
    <div className="ov1405" role="img" aria-label="Three letter counts fill a longest string with no three of the same letter in a row">
      <style>{`
        .ov1405 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1405 .a { fill: var(--primary); opacity: .6; }
        .ov1405 .b { fill: var(--text-dim); opacity: .6; }
        .ov1405 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1405 .pop { animation: ov1405-pop 4s steps(1) infinite; }
        .ov1405 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1405 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1405-pop { 0%,100% { opacity: 1; } 50% { opacity: .4; } }
        @media (prefers-reduced-motion: reduce) { .ov1405 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'aabbcc'.split('').map((ch,i) => <g key={i} className="pop" style={{animationDelay:`${i*.15}s`}}><rect className={ch==='a'?'a':ch==='b'?'b':'c'} x={14+i*48} y="20" width="40" height="34" rx="5" /><text x={34+i*48} y="37">{ch}</text></g>)}
        <text className="cap" x="14" y="86">Use the letter counts you have; never three equal letters in a row.</text>
      </svg>
    </div>
  )
}
