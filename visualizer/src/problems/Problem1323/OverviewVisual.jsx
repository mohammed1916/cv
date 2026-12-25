export default function OverviewVisual() {
  return (
    <div className="ov1323" role="img" aria-label="One digit is changed to a nine, the first one that makes the number larger">
      <style>{`
        .ov1323 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1323 .d { fill: var(--surface2); stroke: var(--border); }
        .ov1323 .pick { fill: var(--primary); animation: ov1323-swap 4s steps(1) infinite; }
        .ov1323 text { fill: var(--text); font-size: 14px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1323 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1323-swap { 0%,50% { opacity: .35; } 51%,100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1323 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        {['2','7','3','6'].map((d,i) => <g key={i}><rect className={i===0?'pick':'d'} x={40+i*56} y="20" width="46" height="36" rx="5" /><text x={63+i*56} y="38">{d}</text></g>)}
        <text className="cap" x="40" y="88">Change at most one digit. Earlier digits matter most.</text>
      </svg>
    </div>
  )
}
