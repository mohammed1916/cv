// Overview visual: all-ones substrings in "0110111". A run of ones of length k adds k substrings ending here.
const CSS = `.p1513-g{opacity:0;animation:p1513-win 12s infinite}
.p1513-a{animation-delay:0s}.p1513-b{animation-delay:3s}.p1513-c{animation-delay:6s}.p1513-d{animation-delay:9s}
@keyframes p1513-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1513-cell{fill:var(--surface2);stroke:var(--border)}
.p1513-ch{fill:var(--text);font:600 15px monospace;text-anchor:middle}
.p1513-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1513-tbl{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1513-goal{fill:var(--primary);font:600 12px system-ui}
@media (prefers-reduced-motion: reduce){.p1513-g{animation:none!important;opacity:0}.p1513-final{opacity:1!important}}`

const S = '0110111'
const X = i => 10 + i * 36

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 280 170" width="100%" role="img" aria-label="Counting all-ones substrings in 0110111">
        {[...S].map((c, i) => (
          <g key={i}>
            <rect className="p1513-cell" x={X(i)} y={20} width={30} height={30} rx={5} />
            <text className="p1513-ch" x={X(i) + 15} y={41}>{c}</text>
          </g>
        ))}
        <g className="p1513-g p1513-a">
          <text className="p1513-cap" x={140} y={80}>Start: current run of ones is 0, total 0</text>
          <text className="p1513-tbl" x={140} y={104}>run 0   total 0</text>
        </g>
        <g className="p1513-g p1513-b">
          <rect x={X(1)} y={16} width={30} height={38} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1513-cap" x={140} y={80}>Index 1 is a 1: run 1 adds 1 substring ending here</text>
          <text className="p1513-tbl" x={140} y={104}>run 1   total 1</text>
        </g>
        <g className="p1513-g p1513-c">
          <rect x={X(2)} y={16} width={66} height={38} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1513-cap" x={140} y={80}>Index 2 is a 1: run 2 adds 2 (ending here)</text>
          <text className="p1513-tbl" x={140} y={104}>run 2   total 1 + 2 = 3</text>
        </g>
        <g className="p1513-g p1513-d p1513-final">
          <rect x={X(4)} y={16} width={102} height={38} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1513-cap" x={140} y={80}>A 0 resets the run; the next run 1,2,3 adds 1+2+3</text>
          <text className="p1513-tbl" x={140} y={104}>final total 3 + 6 = 9</text>
        </g>
        <text className="p1513-goal" x={140} y={150} textAnchor="middle">Goal: sum the current run length at every 1</text>
      </svg>
    </>
  )
}
