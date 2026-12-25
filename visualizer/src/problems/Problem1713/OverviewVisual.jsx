const css = `
.ov1713-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1713-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1713-st { opacity: 0; animation: ov1713-fade 12s linear infinite; }
.ov1713-st1 { animation-delay: 3s; }
.ov1713-st2 { animation-delay: 6s; }
.ov1713-st3 { animation-delay: 9s; }
@keyframes ov1713-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1713-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1713-now { fill: var(--primary); fill-opacity: .5; stroke: var(--primary); stroke-width: 2; }
.ov1713-run { fill: var(--primary); fill-opacity: .2; stroke: var(--primary); stroke-width: 1.2; }
.ov1713-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1713-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1713-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1713-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1713-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1713-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1713-st { animation: none; opacity: 0; }
  .ov1713-st3 { opacity: 1; }
}
`

// target = [1, 2, 3]. arr = [3, 1, 2]. Map each arr value to its target position: 3 -> 2, 1 -> 0, 2 -> 1.
// Positions read in arr order: 2, 0, 1. The longest strictly increasing run is 0, 1, so 3 - 2 = 1.
const arrPos = [['3', '2'], ['1', '0'], ['2', '1']]
const Seq = ({ upto = 3, cls = () => 'ov1713-c' }) => arrPos.slice(0, upto).map(([v, p], i) => (
  <g key={i}>
    <rect className={cls(i)} x={30 + i * 90} y={30} width={70} height={40} rx={7} />
    <text className="ov1713-tx" x={65 + i * 90} y={44}>{`v${v}`}</text>
    <text className="ov1713-lb" x={65 + i * 90} y={60}>{`pos ${p}`}</text>
  </g>
))
const Tails = ({ t }) => (
  <text className="ov1713-lb" x={160} y={100}>{`tails: [${t.join(', ')}]`}</text>
)

export default function OverviewVisual() {
  return (
    <div className="ov1713-root" role="img" aria-label="Turn the array into target positions, then find the longest strictly increasing run of positions. The answer is the target length minus that run.">
      <style>{css}</style>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <g className="ov1713-st ov1713-st0">
          <Seq upto={0} />
          <text className="ov1713-cap" x={160} y={122}>Each arr value becomes its index in target.</text>
          <text className="ov1713-cap" x={160} y={140}>Positions read in arr order: 2, 0, 1.</text>
        </g>
        <g className="ov1713-st ov1713-st1">
          <Seq upto={1} cls={() => 'ov1713-now'} />
          <Tails t={[2]} />
          <text className="ov1713-cap" x={160} y={140}>Position 2 starts a run of length 1.</text>
        </g>
        <g className="ov1713-st ov1713-st2">
          <Seq upto={3} cls={i => (i === 0 ? 'ov1713-c' : i === 1 ? 'ov1713-run' : 'ov1713-run')} />
          <Tails t={[0, 1]} />
          <text className="ov1713-cap" x={160} y={140}>Position 0 replaces 2, then 1 extends it to length 2.</text>
        </g>
        <g className="ov1713-st ov1713-st3">
          <text className="ov1713-big" x={160} y={70}>3 - 2 = 1</text>
          <text className="ov1713-cap" x={160} y={122}>Longest run is 2, so 1 insertion is needed.</text>
          <text className="ov1713-cap" x={160} y={140}>Goal: minimum inserts so target is a subsequence.</text>
        </g>
      </svg>
      <p className="ov1713-goal"><b>Goal:</b> the fewest insertions to make target appear as a subsequence of arr.</p>
    </div>
  )
}
