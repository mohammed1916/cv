export default function OverviewVisual() {
  return (
    <div className="ov1320" role="img" aria-label="A keypad with two fingers; each letter is typed by moving one finger, the other staying put">
      <style>{`
        .ov1320 svg { width: 100%; max-width: 360px; height: auto; display: block; margin: 0 auto; }
        .ov1320 .key { fill: var(--surface2); stroke: var(--border); }
        .ov1320 .f1 { fill: var(--primary); animation: ov1320-a 6s steps(1) infinite; }
        .ov1320 .f2 { fill: var(--text-dim); animation: ov1320-b 6s steps(1) infinite; }
        .ov1320 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1320 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1320-a { 0%,50% { transform: translate(0,0); } 51%,100% { transform: translate(52px,0); } }
        @keyframes ov1320-b { 0%,50% { transform: translate(0,0); } 51%,100% { transform: translate(0,0); } }
        @media (prefers-reduced-motion: reduce) { .ov1320 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 150">
        {[0,1,2].flatMap(r => [0,1,2].map(c => <g key={r+'-'+c}><rect className="key" x={20+c*52} y={10+r*40} width="44" height="32" rx="5" /><text x={42+c*52} y={26+r*40}>{r*3+c+1}</text></g>))}
        <circle className="f1" cx="42" cy="26" r="7" />
        <circle className="f2" cx="94" cy="26" r="7" />
        <text className="cap" x="20" y="146">Pick the cheapest finger to move; the other stays on its letter.</text>
      </svg>
    </div>
  )
}
