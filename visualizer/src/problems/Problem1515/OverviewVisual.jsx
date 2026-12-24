// Overview visual: geometric median by repeated distance-weighted averaging (Weiszfeld steps).
const CSS = `.p1515-g{opacity:0;animation:p1515-win 12s infinite}
.p1515-a{animation-delay:0s}.p1515-b{animation-delay:3s}.p1515-c{animation-delay:6s}.p1515-d{animation-delay:9s}
@keyframes p1515-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1515-pt{fill:var(--text);stroke:var(--border)}
.p1515-lbl{fill:var(--text-dim);font:12px monospace}
.p1515-cap{fill:var(--text);font:600 12px system-ui}
.p1515-goal{fill:var(--primary);font:600 12px system-ui}
.p1515-guess{fill:var(--primary);animation:p1515-walk 12s infinite steps(1)}
.p1515-line{stroke:var(--border);stroke-dasharray:3 3}
@keyframes p1515-walk{0%{transform:translate(0px,0px)}25%{transform:translate(70px,-20px)}50%{transform:translate(38px,-8px)}75%{transform:translate(42px,-2px)}100%{transform:translate(42px,-2px)}}
@media (prefers-reduced-motion: reduce){.p1515-g{animation:none!important;opacity:0}.p1515-final{opacity:1!important}.p1515-guess{animation:none!important}}`

// Points A, B, C (illustrative). Start guess is the centroid.
const P = [[40, 150], [260, 150], [150, 40]]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 190" width="100%" role="img" aria-label="Geometric median of three points">
        <polygon points={P.map(p => p.join(',')).join(' ')} fill="none" stroke="var(--border)" strokeWidth={1.5} />
        {P.map((p, i) => (
          <g key={i}>
            <circle className="p1515-pt" cx={p[0]} cy={p[1]} r={6} />
            <text className="p1515-lbl" x={p[0] + 8} y={p[1] + 4}>{'ABC'[i]}</text>
          </g>
        ))}
        <circle className="p1515-guess" cx={150} cy={113} r={5} />
        <g className="p1515-g p1515-a">
          <text className="p1515-cap" x={150} y={22} textAnchor="middle">Start the guess at the centroid (average of points)</text>
        </g>
        <g className="p1515-g p1515-b">
          <line className="p1515-line" x1={150} y1={113} x2={40} y2={150} />
          <line className="p1515-line" x1={150} y1={113} x2={260} y2={150} />
          <line className="p1515-line" x1={150} y1={113} x2={150} y2={40} />
          <text className="p1515-cap" x={150} y={22} textAnchor="middle">Weight each point by 1 / its distance to the guess</text>
        </g>
        <g className="p1515-g p1515-c">
          <text className="p1515-cap" x={150} y={22} textAnchor="middle">Move the guess to the weighted average: a step toward the near points</text>
        </g>
        <g className="p1515-g p1515-d p1515-final">
          <text className="p1515-cap" x={150} y={22} textAnchor="middle">Repeat until the move is tiny: that point is the median</text>
        </g>
        <text className="p1515-goal" x={150} y={180} textAnchor="middle">Goal: point with the smallest total distance to all points</text>
      </svg>
    </>
  )
}
