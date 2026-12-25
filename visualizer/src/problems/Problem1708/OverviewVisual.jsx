const css = `
.ov1708-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1708-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1708-st { opacity: 0; animation: ov1708-fade 12s linear infinite; }
.ov1708-st1 { animation-delay: 3s; }
.ov1708-st2 { animation-delay: 6s; }
.ov1708-st3 { animation-delay: 9s; }
@keyframes ov1708-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1708-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.1; }
.ov1708-in { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.4; }
.ov1708-best { fill: var(--primary); fill-opacity: .5; stroke: var(--primary); stroke-width: 2; }
.ov1708-win { fill: none; stroke: var(--text); stroke-width: 1.8; stroke-dasharray: 5 3; }
.ov1708-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1708-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1708-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1708-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1708-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1708-st { animation: none; opacity: 0; }
  .ov1708-st3 { opacity: 1; }
}
`

// nums = [1, 4, 3, 4, 2], k = 3. A window starts at i (0 to n - k). Keep the start whose first value is largest.
const nums = [1, 4, 3, 4, 2]
const X = i => 22 + i * 56
const Arr = ({ from = -1, best = -1, cls = () => 'ov1708-c' }) => nums.map((v, i) => (
  <g key={i}>
    <rect className={cls(i)} x={X(i) - 22} y={40} width={44} height={38} rx={7} />
    <text className="ov1708-tx" x={X(i)} y={59}>{v}</text>
    <text className="ov1708-lb" x={X(i)} y={92}>{i}</text>
    {from >= 0 && i >= from && i < from + 3 && <rect className="ov1708-win" x={X(i) - 26} y={36} width={52} height={46} rx={8} />}
    {best === i && <text className="ov1708-lb" x={X(i)} y={106}>best start</text>}
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1708-root" role="img" aria-label="Slide a window of length k across the array and keep the window whose first value is largest.">
      <style>{css}</style>
      <svg viewBox="0 0 320 160" aria-hidden="true">
        <g className="ov1708-st ov1708-st0">
          <Arr />
          <text className="ov1708-cap" x={160} y={142}>Windows of length 3 start at 0, 1 or 2.</text>
        </g>
        <g className="ov1708-st ov1708-st1">
          <Arr from={0} best={0} cls={i => (i < 3 ? 'ov1708-in' : 'ov1708-c')} />
          <text className="ov1708-cap" x={160} y={142}>Window at 0: [1, 4, 3]. Best start is 0.</text>
        </g>
        <g className="ov1708-st ov1708-st2">
          <Arr from={1} best={1} cls={i => (i >= 1 && i <= 3 ? 'ov1708-in' : 'ov1708-c')} />
          <text className="ov1708-cap" x={160} y={142}>Window at 1: [4, 3, 4]. 4 beats 1, so best moves to 1.</text>
        </g>
        <g className="ov1708-st ov1708-st3">
          <Arr from={1} best={1} cls={i => (i >= 1 && i <= 3 ? 'ov1708-best' : 'ov1708-c')} />
          <text className="ov1708-cap" x={160} y={142}>Window at 2 starts with 3, which loses to 4.</text>
          <text className="ov1708-cap" x={160} y={156}>Goal: return [4, 3, 4].</text>
        </g>
      </svg>
      <p className="ov1708-goal"><b>Goal:</b> return the length-k window whose starting value is largest, as the solution's comparison does.</p>
    </div>
  )
}
