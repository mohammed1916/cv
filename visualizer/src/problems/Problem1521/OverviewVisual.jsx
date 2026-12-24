// Overview visual: AND of every subarray. Fix a left end, grow right; the AND only drops. Target 4.
const CSS = `.p1521-g{opacity:0;animation:p1521-win 12s infinite}
.p1521-a{animation-delay:0s}.p1521-b{animation-delay:3s}.p1521-c{animation-delay:6s}.p1521-d{animation-delay:9s}
@keyframes p1521-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1521-cell{fill:var(--surface2);stroke:var(--border)}
.p1521-ch{fill:var(--text);font:600 13px monospace;text-anchor:middle}
.p1521-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1521-tbl{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1521-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1521-g{animation:none!important;opacity:0}.p1521-final{opacity:1!important}}`

// Invented values; target is 4. Bars show the value.
const ARR = [9, 12, 6]
const X = i => 40 + i * 70

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 280 200" width="100%" role="img" aria-label="Range AND values closest to target 4">
        {ARR.map((v, i) => (
          <g key={i}>
            <rect className="p1521-cell" x={X(i) - 22} y={20} width={44} height={30} rx={5} />
            <text className="p1521-ch" x={X(i)} y={40}>{v}</text>
            <text className="p1521-tbl" x={X(i)} y={64}>[{i}]</text>
          </g>
        ))}
        <g className="p1521-g p1521-a">
          <rect x={X(0) - 24} y={16} width={130} height={38} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1521-cap" x={140} y={100}>Left end 0: AND of [9] = 9, [9,12] = 8, [9,12,6] = 0</text>
          <text className="p1521-tbl" x={140} y={122}>the AND only drops as the range grows</text>
        </g>
        <g className="p1521-g p1521-b">
          <rect x={X(1) - 24} y={16} width={100} height={38} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1521-cap" x={140} y={100}>Left end 1: AND of [12] = 12, [12,6] = 4</text>
          <text className="p1521-tbl" x={140} y={122}>4 is exactly the target: difference 0</text>
        </g>
        <g className="p1521-g p1521-c">
          <rect x={X(2) - 24} y={16} width={48} height={38} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1521-cap" x={140} y={100}>Left end 2: AND of [6] = 6, too far from 4</text>
          <text className="p1521-tbl" x={140} y={122}>keep the closest value seen so far</text>
        </g>
        <g className="p1521-g p1521-d p1521-final">
          <text className="p1521-cap" x={140} y={100}>Answer: |4 - 4| = 0</text>
          <text className="p1521-tbl" x={140} y={122}>a sparse table makes each AND a quick lookup</text>
        </g>
        <text className="p1521-goal" x={140} y={180}>Goal: range AND value closest to the target</text>
      </svg>
    </>
  )
}
