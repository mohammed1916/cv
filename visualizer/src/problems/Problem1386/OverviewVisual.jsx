export default function OverviewVisual() {
  return (
    <div className="ov1386" role="img" aria-label="Rows of cinema seats; a reserved seat blocks the seats beside it, and families fill open blocks of three">
      <style>{`
        .ov1386 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1386 .s { fill: var(--surface2); stroke: var(--border); }
        .ov1386 .res { fill: var(--text-dim); }
        .ov1386 .fam { fill: var(--primary); opacity: .5; animation: ov1386-fam 4s ease-in-out infinite; }
        .ov1386 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1386-fam { 0%,100% { opacity: .2; } 50% { opacity: .8; } }
        @media (prefers-reduced-motion: reduce) { .ov1386 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[0,1,2,3,4,5,6,7].map(i => <rect key={i} className={i===2?'res':(i>=4&&i<=6?'fam':'s')} x={12+i*38} y="26" width="32" height="26" rx="5" />)}
        <text className="cap" x="12" y="78">Find the most families of 3 that fit, with aisles kept clear.</text>
      </svg>
    </div>
  )
}
