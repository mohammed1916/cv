const css = `
.ov1716-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1716-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1716-st { opacity: 0; animation: ov1716-fade 12s linear infinite; }
.ov1716-st1 { animation-delay: 3s; }
.ov1716-st2 { animation-delay: 6s; }
.ov1716-st3 { animation-delay: 9s; }
@keyframes ov1716-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1716-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1716-w1 { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.2; }
.ov1716-w2 { fill: var(--primary); fill-opacity: .5; stroke: var(--primary); stroke-width: 1.4; }
.ov1716-tx { fill: var(--text); font: 700 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1716-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1716-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1716-big { fill: var(--text); font: 700 22px system-ui, sans-serif; text-anchor: middle; }
.ov1716-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1716-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1716-st { animation: none; opacity: 0; }
  .ov1716-st3 { opacity: 1; }
}
`

// n = 9 days. Day i (0-based) deposits (week) + (weekday) + 1: week 0 gives 1..7, week 1 gives 2 then 3.
const DX = c => 16 + c * 42
const Week = ({ row, n, cls = () => 'ov1716-cell' }) => Array.from({ length: 7 }, (_, c) => {
  const day = row * 7 + c
  if (day >= n) return null
  const v = Math.floor(day / 7) + (day % 7) + 1
  return (
    <g key={c}>
      <rect className={cls(c)} x={DX(c)} y={34 + row * 56} width={36} height={36} rx={6} />
      <text className="ov1716-tx" x={DX(c) + 18} y={52 + row * 56}>{v}</text>
      <text className="ov1716-lb" x={DX(c) + 18} y={84 + row * 56}>{`d${day}`}</text>
    </g>
  )
})

export default function OverviewVisual() {
  return (
    <div className="ov1716-root" role="img" aria-label="Each week deposits one more than the week before on every day; add every day's deposit for the total savings.">
      <style>{css}</style>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <g className="ov1716-st ov1716-st0">
          <Week row={0} n={9} />
          <Week row={1} n={9} />
          <text className="ov1716-cap" x={160} y={160}>Nine days. Week 1 deposits 1 to 7, week 2 starts at 2.</text>
        </g>
        <g className="ov1716-st ov1716-st1">
          <Week row={0} n={9} cls={() => 'ov1716-w1'} />
          <Week row={1} n={9} />
          <text className="ov1716-cap" x={160} y={160}>Week 1: 1 + 2 + ... + 7 = 28.</text>
        </g>
        <g className="ov1716-st ov1716-st2">
          <Week row={0} n={9} cls={() => 'ov1716-w1'} />
          <Week row={1} n={9} cls={c => (c < 2 ? 'ov1716-w2' : 'ov1716-cell')} />
          <text className="ov1716-cap" x={160} y={160}>Week 2 so far: days d7 and d8 give 2 and 3.</text>
        </g>
        <g className="ov1716-st ov1716-st3">
          <text className="ov1716-big" x={160} y={96}>28 + 2 + 3 = 33</text>
          <text className="ov1716-cap" x={160} y={124}>Goal: total savings after n days.</text>
        </g>
      </svg>
      <p className="ov1716-goal"><b>Goal:</b> the total money saved after n days under the weekly rule.</p>
    </div>
  )
}
