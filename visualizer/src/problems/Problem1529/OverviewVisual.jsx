// Overview visual: target "101" from "000". Walk left to right; a flip starts wherever the target differs from the current state.
const CSS = `.p1529-g{opacity:0;animation:p1529-win 12s infinite}
.p1529-a{animation-delay:0s}.p1529-b{animation-delay:3s}.p1529-c{animation-delay:6s}.p1529-d{animation-delay:9s}
@keyframes p1529-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1529-cell{fill:var(--surface2);stroke:var(--border)}
.p1529-ch{fill:var(--text);font:600 15px monospace;text-anchor:middle}
.p1529-tg{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1529-flip{stroke:var(--primary);stroke-width:3;fill:none}
.p1529-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1529-tbl{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1529-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1529-g{animation:none!important;opacity:0}.p1529-final{opacity:1!important}}`

const TARGET = '101'
const X = i => 60 + i * 60

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 210" width="100%" role="img" aria-label="Minimum flips to reach target 101 from 000">
        {[0, 1, 2].map(i => (
          <g key={i}>
            <rect className="p1529-cell" x={X(i) - 22} y={30} width={44} height={32} rx={5} />
            <text className="p1529-ch" x={X(i)} y={52}>0</text>
            <text className="p1529-tg" x={X(i)} y={80}>target {TARGET[i]}</text>
          </g>
        ))}
        <text className="p1529-tbl" x={X(0)} y={18} textAnchor="start">state starts 000</text>
        <g className="p1529-g p1529-a">
          <rect x={X(0) - 26} y={26} width={52} height={40} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1529-cap" x={150} y={112}>Position 0 needs 1 but holds 0: flip from here</text>
          <text className="p1529-tbl" x={150} y={134}>flips 1, the state is now 111 from here on</text>
        </g>
        <g className="p1529-g p1529-b">
          <rect x={X(1) - 26} y={26} width={52} height={40} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1529-cap" x={150} y={112}>Position 1 needs 0 but now holds 1: flip again</text>
          <text className="p1529-tbl" x={150} y={134}>flips 2</text>
        </g>
        <g className="p1529-g p1529-c">
          <rect x={X(2) - 26} y={26} width={52} height={40} rx={6} fill="none" stroke="var(--primary)" strokeWidth={2} />
          <text className="p1529-cap" x={150} y={112}>Position 2 needs 1 but holds 0: flip again</text>
          <text className="p1529-tbl" x={150} y={134}>flips 3</text>
        </g>
        <g className="p1529-g p1529-d p1529-final">
          <text className="p1529-cap" x={150} y={112}>Each change in the target starts one flip</text>
          <text className="p1529-tbl" x={150} y={134}>minimum flips = 3</text>
        </g>
        <text className="p1529-goal" x={150} y={190}>Goal: fewest suffix flips to turn zeros into the target</text>
      </svg>
    </>
  )
}
