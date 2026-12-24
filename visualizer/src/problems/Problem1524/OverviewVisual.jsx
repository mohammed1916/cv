// Overview visual: prefix-sum parity. Odd-sum subarrays end where an earlier prefix has the opposite parity. Array [1,2,3].
const CSS = `.p1524-g{opacity:0;animation:p1524-win 12s infinite}
.p1524-a{animation-delay:0s}.p1524-b{animation-delay:3s}.p1524-c{animation-delay:6s}.p1524-d{animation-delay:9s}
@keyframes p1524-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1524-cell{fill:var(--surface2);stroke:var(--border)}
.p1524-ch{fill:var(--text);font:600 14px monospace;text-anchor:middle}
.p1524-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1524-tbl{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1524-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1524-g{animation:none!important;opacity:0}.p1524-final{opacity:1!important}}`

const ARR = [1, 2, 3]
const X = i => 60 + i * 60

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 200" width="100%" role="img" aria-label="Parity of prefix sums for 1 2 3">
        {ARR.map((v, i) => (
          <g key={i}>
            <rect className="p1524-cell" x={X(i) - 20} y={40} width={40} height={30} rx={5} />
            <text className="p1524-ch" x={X(i)} y={61}>{v}</text>
          </g>
        ))}
        <text className="p1524-tbl" x={X(0) - 20} y={26}>empty</text>
        <g className="p1524-g p1524-a">
          <text className="p1524-cap" x={150} y={120}>Start: even count 1 (the empty prefix), odd count 0</text>
          <text className="p1524-tbl" x={150} y={142}>even 1   odd 0   total 0</text>
        </g>
        <g className="p1524-g p1524-b">
          <text className="p1524-cap" x={150} y={120}>Value 1: prefix 1 is odd, earlier even prefix gives +1</text>
          <text className="p1524-tbl" x={150} y={142}>even 1   odd 1   total 1</text>
        </g>
        <g className="p1524-g p1524-c">
          <text className="p1524-cap" x={150} y={120}>Value 2: prefix 3 is odd, even prefix 0 gives +1</text>
          <text className="p1524-tbl" x={150} y={142}>even 1   odd 2   total 2</text>
        </g>
        <g className="p1524-g p1524-d p1524-final">
          <text className="p1524-cap" x={150} y={120}>Value 3: prefix 6 is even, two odd prefixes give +2</text>
          <text className="p1524-tbl" x={150} y={142}>total 4: [1], [1,2], [2,3], [3]</text>
        </g>
        <text className="p1524-goal" x={150} y={186}>Goal: count subarrays whose sum is odd</text>
      </svg>
    </>
  )
}
