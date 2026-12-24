// Overview visual: target [3,1,5,4,2]. Each rise above the previous height starts new increments; falls cost nothing.
const CSS = `.p1526-g{opacity:0;animation:p1526-win 12s infinite}
.p1526-a{animation-delay:0s}.p1526-b{animation-delay:3s}.p1526-c{animation-delay:6s}.p1526-d{animation-delay:9s}
@keyframes p1526-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1526-bar{fill:var(--surface2);stroke:var(--border)}
.p1526-new{fill:var(--primary);opacity:.8}
.p1526-v{fill:var(--text);font:600 11px monospace;text-anchor:middle}
.p1526-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1526-tbl{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1526-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1526-g{animation:none!important;opacity:0}.p1526-final{opacity:1!important}}`

const H = [3, 1, 5, 4, 2]
const BASE = 150
const UNIT = 16
const X = i => 30 + i * 52

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 230" width="100%" role="img" aria-label="Increments needed for target heights 3 1 5 4 2">
        {H.map((h, i) => (
          <g key={i}>
            <rect className="p1526-bar" x={X(i)} y={BASE - h * UNIT} width={36} height={h * UNIT} rx={3} />
            <text className="p1526-v" x={X(i) + 18} y={BASE + 14}>{h}</text>
          </g>
        ))}
        <line x1={20} y1={BASE} x2={290} y2={BASE} stroke="var(--border)" />
        <g className="p1526-g p1526-a">
          <rect className="p1526-new" x={X(0)} y={BASE - 3 * UNIT} width={36} height={3 * UNIT} rx={3} />
          <text className="p1526-cap" x={150} y={38}>Start at 0. Height 3 rises by 3: 3 new increments</text>
          <text className="p1526-tbl" x={150} y={58}>total 3</text>
        </g>
        <g className="p1526-g p1526-b">
          <text className="p1526-cap" x={150} y={38}>Height 1 falls below 3: earlier increments already cover it</text>
          <text className="p1526-tbl" x={150} y={58}>total 3, nothing added</text>
        </g>
        <g className="p1526-g p1526-c">
          <rect className="p1526-new" x={X(2)} y={BASE - 5 * UNIT} width={36} height={4 * UNIT} rx={3} />
          <text className="p1526-cap" x={150} y={38}>Height 5 rises 4 above height 1: 4 new increments</text>
          <text className="p1526-tbl" x={150} y={58}>total 7</text>
        </g>
        <g className="p1526-g p1526-d p1526-final">
          <text className="p1526-cap" x={150} y={38}>Heights 4 and 2 are not above the previous height</text>
          <text className="p1526-tbl" x={150} y={58}>minimum operations = 7</text>
        </g>
        <text className="p1526-goal" x={150} y={212}>Goal: fewest subarray +1 operations to build the target</text>
      </svg>
    </>
  )
}
