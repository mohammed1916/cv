export default function OverviewVisual() {
  return (
    <div className="ov1309" role="img" aria-label="A digit string is read left to right; a pair of digits marked with # maps to a letter, single digits map too">
      <style>{`
        .ov1309 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1309 .d { fill: var(--surface2); stroke: var(--border); }
        .ov1309 .pair { fill: var(--primary); opacity: .35; animation: ov1309-pair 4s ease-in-out infinite; }
        .ov1309 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1309 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1309-pair { 0%,100% { opacity: .2; } 50% { opacity: .8; } }
        @media (prefers-reduced-motion: reduce) { .ov1309 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        {['1','0','#','2','5','#','2','3'].map((ch,i) => <g key={i}><rect className={i<3?'pair':'d'} x={14+i*38} y="20" width="32" height="30" rx="4" /><text x={30+i*38} y="35">{ch}</text></g>)}
        <text className="cap" x="14" y="80">Digits group into letters: single digits or marked pairs.</text>
        <text className="cap" x="14" y="98">Count every way the whole string can be decoded.</text>
      </svg>
    </div>
  )
}
