// Overview visual: spans per letter, closed so every copy of each letter is inside, then pick by earliest right end.
const CSS = `.p1520-g{opacity:0;animation:p1520-win 12s infinite}
.p1520-a{animation-delay:0s}.p1520-b{animation-delay:3s}.p1520-c{animation-delay:6s}.p1520-d{animation-delay:9s}
@keyframes p1520-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1520-cell{fill:var(--surface2);stroke:var(--border)}
.p1520-ch{fill:var(--text);font:600 14px monospace;text-anchor:middle}
.p1520-span{fill:none;stroke:var(--primary);stroke-width:3}
.p1520-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1520-tbl{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1520-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1520-g{animation:none!important;opacity:0}.p1520-final{opacity:1!important}}`

// Invented string: a c b c a x b (indices 0..6)
const S = 'acbcaxb'
const X = i => 12 + i * 38

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 290 190" width="100%" role="img" aria-label="Non-overlapping letter spans">
        {[...S].map((c, i) => (
          <g key={i}>
            <rect className="p1520-cell" x={X(i)} y={30} width={30} height={30} rx={5} />
            <text className="p1520-ch" x={X(i) + 15} y={51}>{c}</text>
          </g>
        ))}
        <g className="p1520-g p1520-a">
          <rect x={X(0)} y={24} width={30} height={42} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <rect x={X(1)} y={24} width={X(3) - X(1) + 30} height={42} rx={6} fill="none" stroke="var(--border)" strokeWidth={2} strokeDasharray="4 3" />
          <text className="p1520-cap" x={145} y={100}>Each letter's first-to-last span: a at 0, c at 1-3, b at 2-6</text>
          <text className="p1520-tbl" x={145} y={122}>c at 1 and 3 starts outside b's span</text>
        </g>
        <g className="p1520-g p1520-b">
          <rect x={X(1)} y={24} width={X(6) - X(1) + 30} height={42} rx={6} fill="none" stroke="var(--primary)" strokeWidth={3} />
          <text className="p1520-cap" x={145} y={100}>Expand b's span to 1-6 so every c is inside</text>
          <text className="p1520-tbl" x={145} y={122}>now b's span holds all copies of b, c and x</text>
        </g>
        <g className="p1520-g p1520-c">
          <rect x={X(0)} y={24} width={30} height={42} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1520-cap" x={145} y={100}>Keep spans that are valid: a (0) and the b span (1-6)</text>
          <text className="p1520-tbl" x={145} y={122}>they do not overlap each other</text>
        </g>
        <g className="p1520-g p1520-d p1520-final">
          <rect x={X(0)} y={24} width={30} height={42} rx={6} fill="none" stroke="var(--primary)" strokeWidth={3} />
          <text className="p1520-cap" x={145} y={100}>Choose by earliest right end: a ends first at 0</text>
          <text className="p1520-tbl" x={145} y={122}>answer 2 non-overlapping substrings</text>
        </g>
        <text className="p1520-goal" x={145} y={170}>Goal: the most valid spans with none overlapping</text>
      </svg>
    </>
  )
}
