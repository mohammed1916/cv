// Overview visual: 9 full bottles, exchange 3 empties for 1 full. Total drunk = 13.
const CSS = `.p1518-g{opacity:0;animation:p1518-win 12s infinite}
.p1518-a{animation-delay:0s}.p1518-b{animation-delay:3s}.p1518-c{animation-delay:6s}.p1518-d{animation-delay:9s}
@keyframes p1518-win{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
.p1518-bottle{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.p1518-full{fill:var(--primary);opacity:.75}
.p1518-cap{fill:var(--text);font:600 12px system-ui;text-anchor:middle}
.p1518-tbl{fill:var(--text-dim);font:12px monospace;text-anchor:middle}
.p1518-goal{fill:var(--primary);font:600 12px system-ui;text-anchor:middle}
@media (prefers-reduced-motion: reduce){.p1518-g{animation:none!important;opacity:0}.p1518-final{opacity:1!important}}`

const Bottle = ({ x, y, full }) => (
  <rect className={full ? 'p1518-bottle p1518-full' : 'p1518-bottle'} x={x} y={y} width={16} height={34} rx={4} />
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <svg viewBox="0 0 300 180" width="100%" role="img" aria-label="Drinking and exchanging water bottles">
        <g className="p1518-g p1518-a">
          {Array.from({ length: 9 }, (_, i) => <Bottle key={i} x={20 + i * 26} y={30} full />)}
          <text className="p1518-cap" x={150} y={90}>Drink all 9 full bottles: total 9, empties 9</text>
          <text className="p1518-tbl" x={150} y={112}>full 0   empty 9   total 9</text>
        </g>
        <g className="p1518-g p1518-b">
          {Array.from({ length: 9 }, (_, i) => <Bottle key={i} x={20 + i * 26} y={30} />)}
          <text className="p1518-cap" x={150} y={90}>Trade 9 empties, 3 at a time, for 3 new full bottles</text>
          <text className="p1518-tbl" x={150} y={112}>full 3   empty 0   total 9</text>
        </g>
        <g className="p1518-g p1518-c">
          {Array.from({ length: 3 }, (_, i) => <Bottle key={i} x={20 + i * 26} y={30} full />)}
          <text className="p1518-cap" x={150} y={90}>Drink the 3: total 12, empties 3 again</text>
          <text className="p1518-tbl" x={150} y={112}>full 0   empty 3   total 12</text>
        </g>
        <g className="p1518-g p1518-d p1518-final">
          <Bottle x={20} y={30} full />
          <text className="p1518-cap" x={150} y={90}>Trade the last 3 empties for 1, drink it: total 13</text>
          <text className="p1518-tbl" x={150} y={112}>1 empty is left, fewer than 3, so stop</text>
        </g>
        <text className="p1518-goal" x={150} y={160}>Goal: count every bottle drunk, including those received by exchange</text>
      </svg>
    </>
  )
}
