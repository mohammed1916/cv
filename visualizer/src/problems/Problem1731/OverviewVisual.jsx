const css = `
.ov1731-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1731-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1731-st { opacity: 0; animation: ov1731-fade 12s linear infinite; }
.ov1731-st1 { animation-delay: 3s; }
.ov1731-st2 { animation-delay: 6s; }
.ov1731-st3 { animation-delay: 9s; }
@keyframes ov1731-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1731-row { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1731-hit { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.5; }
.ov1731-res { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.ov1731-tx { fill: var(--text); font: 600 12px ui-monospace, monospace; dominant-baseline: middle; }
.ov1731-hd { fill: var(--text-dim); font: 700 11px system-ui, sans-serif; dominant-baseline: middle; }
.ov1731-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1731-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1731-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1731-st { animation: none; opacity: 0; }
  .ov1731-st3 { opacity: 1; }
}
`

// Invented staff: [id, name, age, reports_to]. Ann manages Bo (40) and Cy (25).
const staff = [[1, 'Ann', 30, '-'], [2, 'Bo', 40, '1'], [3, 'Cy', 25, '1']]
const Staff = ({ cls = () => 'ov1731-row' }) => staff.map((s, i) => (
  <g key={i}>
    <rect className={cls(i)} x={10} y={26 + i * 24} width={300} height={20} rx={4} />
    <text className="ov1731-tx" x={18} y={37 + i * 24}>{`id ${s[0]}  ${s[1]}  age ${s[2]}  reports_to ${s[3]}`}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1731-root" role="img" aria-label="Join each employee to their manager, group by manager, count the reports, and round the average age half up.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <text className="ov1731-hd" x={18} y={16}>Employees</text>
        <g className="ov1731-st ov1731-st0">
          <Staff />
          <text className="ov1731-cap" x={160} y={114}>Pair each employee with the manager they report to.</text>
          <text className="ov1731-cap" x={160} y={132}>Ann (id 1) is the manager that others point to.</text>
        </g>
        <g className="ov1731-st ov1731-st1">
          <Staff cls={i => (i > 0 ? 'ov1731-hit' : 'ov1731-row')} />
          <text className="ov1731-cap" x={160} y={114}>Bo and Cy both report to manager 1 (Ann).</text>
          <text className="ov1731-cap" x={160} y={132}>Group by manager: count 2 reports.</text>
        </g>
        <g className="ov1731-st ov1731-st2">
          <Staff cls={i => (i > 0 ? 'ov1731-hit' : 'ov1731-row')} />
          <text className="ov1731-cap" x={160} y={114}>Average age (40 + 25) / 2 = 32.5.</text>
          <text className="ov1731-cap" x={160} y={132}>ROUND half up turns 32.5 into 33.</text>
        </g>
        <g className="ov1731-st ov1731-st3">
          <rect className="ov1731-res" x={10} y={110} width={300} height={30} rx={6} />
          <text className="ov1731-tx" x={18} y={125}>id 1   Ann   reports 2   average_age 33</text>
          <text className="ov1731-cap" x={160} y={158}>Goal: one row per manager, with the count and rounded average.</text>
        </g>
      </svg>
      <p className="ov1731-goal"><b>Goal:</b> for each manager with reports, the number of direct reports and their average age rounded half up.</p>
    </div>
  )
}
