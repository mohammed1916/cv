const css = `
.ov1693-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1693-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1693-st { opacity: 0; animation: ov1693-fade 12s linear infinite; }
.ov1693-st1 { animation-delay: 3s; }
.ov1693-st2 { animation-delay: 6s; }
.ov1693-st3 { animation-delay: 9s; }
@keyframes ov1693-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1693-row { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1693-grp { fill: var(--primary); fill-opacity: .2; stroke: var(--primary); stroke-width: 1.5; }
.ov1693-res { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.4; }
.ov1693-tx { fill: var(--text); font: 600 12px system-ui, sans-serif; dominant-baseline: middle; }
.ov1693-hd { fill: var(--text-dim); font: 700 11px system-ui, sans-serif; dominant-baseline: middle; }
.ov1693-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1693-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1693-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1693-st { animation: none; opacity: 0; }
  .ov1693-st3 { opacity: 1; }
}
`

// Invented rows: [date, make, lead, partner]. Grouping by date and make counts DISTINCT leads and partners.
const data = [
  ['d1', 'M1', 'L1', 'P9'],
  ['d1', 'M1', 'L1', 'P8'],
  ['d1', 'M1', 'L2', 'P9'],
  ['d1', 'M2', 'L3', 'P7'],
]
const Table = ({ cls = () => 'ov1693-row' }) => data.map((r, i) => (
  <g key={i}>
    <rect className={cls(i)} x={10} y={36 + i * 26} width={300} height={22} rx={5} />
    <text className="ov1693-tx" x={20} y={47 + i * 26}>{r.join('   ')}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1693-root" role="img" aria-label="Group sales rows by date and make, then count the distinct leads and distinct partners in each group.">
      <style>{css}</style>
      <svg viewBox="0 0 320 210" aria-hidden="true">
        <text className="ov1693-hd" x={20} y={22}>date    make   lead   partner</text>
        <g className="ov1693-st ov1693-st0">
          <Table />
          <text className="ov1693-cap" x={160} y={160}>Rows of daily sales. Group by (date, make).</text>
          <text className="ov1693-cap" x={160} y={180}>Counting rows would double-count repeat leads.</text>
        </g>
        <g className="ov1693-st ov1693-st1">
          <Table cls={i => (i < 3 ? 'ov1693-grp' : 'ov1693-row')} />
          <text className="ov1693-cap" x={160} y={160}>Group d1 + M1 holds the first three rows.</text>
          <text className="ov1693-cap" x={160} y={180}>Group d1 + M2 holds the last row.</text>
        </g>
        <g className="ov1693-st ov1693-st2">
          <Table cls={i => (i < 3 ? 'ov1693-grp' : 'ov1693-row')} />
          <text className="ov1693-cap" x={160} y={160}>d1 + M1: leads {'{L1, L2}'} = 2, partners {'{P9, P8}'} = 2.</text>
          <text className="ov1693-cap" x={160} y={180}>L1 repeats and P9 repeats, so only distinct values count.</text>
        </g>
        <g className="ov1693-st ov1693-st3">
          <rect className="ov1693-res" x={10} y={150} width={300} height={22} rx={5} />
          <text className="ov1693-tx" x={20} y={161}>d1   M1   2 leads   2 partners</text>
          <rect className="ov1693-res" x={10} y={176} width={300} height={22} rx={5} />
          <text className="ov1693-tx" x={20} y={187}>d1   M2   1 lead    1 partner</text>
        </g>
      </svg>
      <p className="ov1693-goal"><b>Goal:</b> one row per (date, make) with the count of distinct leads and distinct partners.</p>
    </div>
  )
}
