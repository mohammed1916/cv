// Overview visual: odd count in [3,7] as odds(7) - odds(2), using the number line instead of a scan.
const CSS = `.p1523-g{opacity:0;animation:p1523-win 12s infinite}
.p1523-a{animation-delay:0s}.p1523-b{animation-delay:3s}.p1523-c{animation-delay:6s}.p1523-d{animation-delay:9s}
@keyframes p1523-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1523-axis{stroke:var(--border);stroke-width:2}
.p1523-n{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1523-odd{fill:var(--primary)}
.p1523-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1523-tbl{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1523-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1523-g{animation:none!important;opacity:0}.p1523-final{opacity:1!important}}`

const X = n => 30 + n * 30

export default function OverviewVisual() {
  const nums = [0, 1, 2, 3, 4, 5, 6, 7, 8]
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 180" width="100%" role="img" aria-label="Counting odd numbers from 3 to 7 on a number line">
        <line className="p1523-axis" x1={X(0)} y1={50} x2={X(8)} y2={50} />
        {nums.map(n => (
          <g key={n}>
            <line className="p1523-axis" x1={X(n)} y1={44} x2={X(n)} y2={56} />
            <text className="p1523-n" x={X(n)} y={72}>{n}</text>
          </g>
        ))}
        {[1, 3, 5, 7].map(n => <circle key={n} className="p1523-odd" cx={X(n)} cy={50} r={5} />)}
        <g className="p1523-g p1523-a">
          <rect x={X(0) - 8} y={28} width={X(7) - X(0) + 16} height={44} rx={8} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1523-cap" x={150} y={104}>Odds from 0 through high = 7: 1, 3, 5, 7</text>
          <text className="p1523-tbl" x={150} y={126}>count = 4</text>
        </g>
        <g className="p1523-g p1523-b">
          <rect x={X(0) - 8} y={28} width={X(2) - X(0) + 16} height={44} rx={8} fill="none" stroke="var(--border)" strokeWidth={2} strokeDasharray="4 3" />
          <text className="p1523-cap" x={150} y={104}>Set aside the odds below low = 3: only 1</text>
          <text className="p1523-tbl" x={150} y={126}>count = 1</text>
        </g>
        <g className="p1523-g p1523-c">
          <rect x={X(3) - 8} y={28} width={X(7) - X(3) + 16} height={44} rx={8} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1523-cap" x={150} y={104}>Subtract: 4 - 1 leaves the odds in [3, 7]</text>
          <text className="p1523-tbl" x={150} y={126}>3, 5, 7 remain</text>
        </g>
        <g className="p1523-g p1523-d p1523-final">
          <text className="p1523-cap" x={150} y={104}>Answer: 3 odd numbers</text>
          <text className="p1523-tbl" x={150} y={126}>no need to list every integer</text>
        </g>
        <text className="p1523-goal" x={150} y={168}>Goal: count odd integers between low and high without scanning them</text>
      </svg>
    </>
  )
}
