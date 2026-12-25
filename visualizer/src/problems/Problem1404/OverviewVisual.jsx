export default function OverviewVisual() {
  return (
    <div className="ov1404" role="img" aria-label="A binary string's bits are read from the right: a zero shifts, a one adds a step, until the value reaches one">
      <style>{`
        .ov1404 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1404 .b { fill: var(--surface2); stroke: var(--border); }
        .ov1404 .cur { fill: var(--primary); animation: ov1404-cur 5s steps(1) infinite; }
        .ov1404 text { fill: var(--text); font-size: 13px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1404 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1404-cur { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1404 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'1101'.split('').map((b,i) => <g key={i}><rect className={i===3?'cur':'b'} x={14+i*56} y="20" width="46" height="34" rx="5" /><text x={37+i*56} y="37">{b}</text></g>)}
        <text className="cap" x="14" y="82">Zero: halve. One: add one first, then halve.</text>
        <text className="cap" x="14" y="100">Count the steps until the value is 1.</text>
      </svg>
    </div>
  )
}
