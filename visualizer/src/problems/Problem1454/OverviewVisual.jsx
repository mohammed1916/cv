export default function OverviewVisual() {
  return (
    <div className="ov1454" role="img" aria-label="A calendar strip of login days; an account is active when five days in a row have logins">
      <style>{`
        .ov1454 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1454 .d { fill: var(--surface2); stroke: var(--border); }
        .ov1454 .run { fill: var(--primary); opacity: .6; animation: ov1454-run 4s ease-in-out infinite; }
        .ov1454 text { fill: var(--text-dim); font-size: 9px; text-anchor: middle; dominant-baseline: middle; }
        .ov1454 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1454-run { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1454 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[1,1,0,1,1,1,1,1,0,1].map((b,i) => <g key={i}><rect className={b?'run':'d'} x={12+i*30} y="26" width="26" height="26" rx="4" /><text x={25+i*30} y="18">{i+1}</text></g>)}
        <text className="cap" x="12" y="88">Find accounts with five consecutive days of logins.</text>
      </svg>
    </div>
  )
}
