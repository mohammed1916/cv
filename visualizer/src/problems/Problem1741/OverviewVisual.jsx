const css = `
.ov1741-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1741-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1741-st { opacity: 0; animation: ov1741-fade 12s linear infinite; }
.ov1741-st1 { animation-delay: 3s; }
.ov1741-st2 { animation-delay: 6s; }
.ov1741-st3 { animation-delay: 9s; }
@keyframes ov1741-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1741-row { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1741-grp { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.5; }
.ov1741-res { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.4; }
.ov1741-tx { fill: var(--text); font: 600 12px ui-monospace, monospace; dominant-baseline: middle; }
.ov1741-hd { fill: var(--text-dim); font: 700 11px system-ui, sans-serif; dominant-baseline: middle; }
.ov1741-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1741-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1741-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1741-st { animation: none; opacity: 0; }
  .ov1741-st3 { opacity: 1; }
}
`

// Invented badge rows: [day, employee, in, out]. Time in a room is out - in, summed per (day, employee).
const rows = [[1, 1, 1, 4], [1, 1, 6, 8], [1, 2, 2, 3]]
const Rows = ({ cls = () => 'ov1741-row' }) => rows.map((r, i) => (
  <g key={i}>
    <rect className={cls(i)} x={10} y={30 + i * 24} width={300} height={20} rx={4} />
    <text className="ov1741-tx" x={18} y={41 + i * 24}>{`day ${r[0]}  emp ${r[1]}  in ${r[2]}  out ${r[3]}  = ${r[3] - r[2]}`}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1741-root" role="img" aria-label="Group visit rows by day and employee, add the out minus in time for each row, and list one total per group.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <text className="ov1741-hd" x={18} y={16}>Visits</text>
        <g className="ov1741-st ov1741-st0">
          <Rows />
          <text className="ov1741-cap" x={160} y={120}>Each row: out minus in is the time in the room.</text>
        </g>
        <g className="ov1741-st ov1741-st1">
          <Rows cls={i => (i < 2 ? 'ov1741-grp' : 'ov1741-row')} />
          <text className="ov1741-cap" x={160} y={120}>Day 1, employee 1 has two rows: 3 + 2 = 5.</text>
        </g>
        <g className="ov1741-st ov1741-st2">
          <Rows cls={i => (i === 2 ? 'ov1741-grp' : 'ov1741-row')} />
          <text className="ov1741-cap" x={160} y={120}>Day 1, employee 2 has one row: 1.</text>
        </g>
        <g className="ov1741-st ov1741-st3">
          <rect className="ov1741-res" x={10} y={104} width={300} height={22} rx={5} />
          <text className="ov1741-tx" x={18} y={115}>day 1   emp 1   total 5</text>
          <rect className="ov1741-res" x={10} y={130} width={300} height={22} rx={5} />
          <text className="ov1741-tx" x={18} y={141}>day 1   emp 2   total 1</text>
        </g>
      </svg>
      <p className="ov1741-goal"><b>Goal:</b> one row per (day, employee) with the total time spent.</p>
    </div>
  )
}
