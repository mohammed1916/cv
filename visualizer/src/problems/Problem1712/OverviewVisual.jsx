const css = `
.ov1712-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1712-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1712-st { opacity: 0; animation: ov1712-fade 12s linear infinite; }
.ov1712-st1 { animation-delay: 3s; }
.ov1712-st2 { animation-delay: 6s; }
.ov1712-st3 { animation-delay: 9s; }
@keyframes ov1712-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1712-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1712-l { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.4; }
.ov1712-m { fill: var(--primary); fill-opacity: .6; stroke: var(--primary); stroke-width: 1.6; }
.ov1712-r { fill: none; stroke: var(--text); stroke-width: 1.4; stroke-dasharray: 4 3; }
.ov1712-cut { stroke: var(--text-dim); stroke-width: 2; }
.ov1712-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1712-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1712-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1712-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1712-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1712-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1712-st { animation: none; opacity: 0; }
  .ov1712-st3 { opacity: 1; }
}
`

// nums = [1, 1, 1, 1]. Prefix sums: 0, 1, 2, 3, 4. Cuts make left, middle and right parts with left <= middle <= right.
const X = i => 24 + i * 70
const Cells = ({ cls = () => 'ov1712-c' }) => [0, 1, 2, 3].map(i => (
  <g key={i}>
    <rect className={cls(i)} x={X(i)} y={36} width={60} height={36} rx={6} />
    <text className="ov1712-tx" x={X(i) + 30} y={54}>1</text>
    <text className="ov1712-lb" x={X(i) + 30} y={86}>{`pre ${i + 1}`}</text>
  </g>
))
const Cut = ({ at }) => <line className="ov1712-cut" x1={at} y1={28} x2={at} y2={80} />

export default function OverviewVisual() {
  return (
    <div className="ov1712-root" role="img" aria-label="Using prefix sums, for each left cut count the middle cuts that keep left at most middle, and middle at most right.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1712-st ov1712-st0">
          <Cells />
          <text className="ov1712-cap" x={160} y={124}>Three non-empty parts. Sums must satisfy left &lt;= middle &lt;= right.</text>
          <text className="ov1712-cap" x={160} y={142}>Prefix sums let each part's sum be read in one subtraction.</text>
        </g>
        <g className="ov1712-st ov1712-st1">
          <Cells cls={i => (i === 0 ? 'ov1712-l' : 'ov1712-c')} />
          <Cut at={94} />
          <text className="ov1712-cap" x={160} y={124}>Left cut after index 0: left sum 1.</text>
          <text className="ov1712-cap" x={160} y={142}>Find middle cuts where the middle sum is at least 1.</text>
        </g>
        <g className="ov1712-st ov1712-st2">
          <Cells cls={i => (i === 0 ? 'ov1712-l' : i === 1 ? 'ov1712-m' : i >= 2 ? 'ov1712-r' : 'ov1712-c')} />
          <Cut at={94} />
          <Cut at={164} />
          <text className="ov1712-cap" x={160} y={124}>Middle [1] sums 1, right [1, 1] sums 2: valid. Count 1.</text>
        </g>
        <g className="ov1712-st ov1712-st3">
          <Cells cls={() => 'ov1712-c'} />
          <text className="ov1712-big" x={160} y={68}>1</text>
          <text className="ov1712-cap" x={160} y={124}>Left cut after index 1 (sum 2) leaves no valid middle.</text>
          <text className="ov1712-cap" x={160} y={142}>Goal: count valid (left, middle) cut pairs, here 1.</text>
        </g>
      </svg>
      <p className="ov1712-goal"><b>Goal:</b> count ways to cut the array into three non-empty parts whose sums are non-decreasing, modulo 1000000007.</p>
    </div>
  )
}
