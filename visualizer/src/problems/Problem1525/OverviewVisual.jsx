// Overview visual: for "abcd", compare distinct letters left of each split with distinct letters right of it.
const CSS = `.p1525-g{opacity:0;animation:p1525-win 12s infinite}
.p1525-a{animation-delay:0s}.p1525-b{animation-delay:3s}.p1525-c{animation-delay:6s}.p1525-d{animation-delay:9s}
@keyframes p1525-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1525-cell{fill:var(--surface2);stroke:var(--border)}
.p1525-ch{fill:var(--text);font:600 14px monospace;text-anchor:middle}
.p1525-cut{stroke:var(--primary);stroke-width:3;stroke-dasharray:4 3}
.p1525-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1525-tbl{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1525-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1525-g{animation:none!important;opacity:0}.p1525-final{opacity:1!important}}`

const S = 'abcd'
const X = i => 40 + i * 52

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 280 200" width="100%" role="img" aria-label="Splitting abcd and counting distinct letters on each side">
        {[...S].map((c, i) => (
          <g key={i}>
            <rect className="p1525-cell" x={X(i) - 18} y={20} width={36} height={30} rx={5} />
            <text className="p1525-ch" x={X(i)} y={41}>{c}</text>
          </g>
        ))}
        <g className="p1525-g p1525-a">
          <line className="p1525-cut" x1={X(0) + 18} y1={12} x2={X(0) + 18} y2={58} />
          <text className="p1525-cap" x={140} y={100}>Split a | bcd: left has 1 letter, right has 3</text>
          <text className="p1525-tbl" x={140} y={122}>1 vs 3: not equal, not good</text>
        </g>
        <g className="p1525-g p1525-b">
          <line className="p1525-cut" x1={X(1) + 18} y1={12} x2={X(1) + 18} y2={58} />
          <text className="p1525-cap" x={140} y={100}>Split ab | cd: left has 2 letters, right has 2</text>
          <text className="p1525-tbl" x={140} y={122}>2 vs 2: equal, a good split</text>
        </g>
        <g className="p1525-g p1525-c">
          <line className="p1525-cut" x1={X(2) + 18} y1={12} x2={X(2) + 18} y2={58} />
          <text className="p1525-cap" x={140} y={100}>Split abc | d: left has 3 letters, right has 1</text>
          <text className="p1525-tbl" x={140} y={122}>3 vs 1: not good</text>
        </g>
        <g className="p1525-g p1525-d p1525-final">
          <text className="p1525-cap" x={140} y={100}>Left counts come from a prefix scan, right counts from a suffix scan</text>
          <text className="p1525-tbl" x={140} y={122}>good splits = 1</text>
        </g>
        <text className="p1525-goal" x={140} y={170}>Goal: count split points with equal distinct letters on both sides</text>
      </svg>
    </>
  )
}
