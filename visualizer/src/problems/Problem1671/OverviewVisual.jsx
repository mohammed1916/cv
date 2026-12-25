const css = `
.ov1671-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1671-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1671-st { opacity: 0; animation: ov1671-fade 12s linear infinite; }
.ov1671-st1 { animation-delay: 3s; }
.ov1671-st2 { animation-delay: 6s; }
.ov1671-st3 { animation-delay: 9s; }
@keyframes ov1671-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1671-bar { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1671-up { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.2; }
.ov1671-dn { fill: var(--primary); fill-opacity: .08; stroke: var(--primary); stroke-dasharray: 4 3; stroke-width: 1.2; }
.ov1671-peak { fill: var(--primary); fill-opacity: .7; stroke: var(--primary); stroke-width: 1.5; }
.ov1671-gone { fill: none; stroke: var(--border); stroke-dasharray: 3 3; opacity: .7; }
.ov1671-tx { fill: var(--text); font: 600 12px system-ui, sans-serif; text-anchor: middle; }
.ov1671-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1671-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1671-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1671-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1671-st { animation: none; opacity: 0; }
  .ov1671-st3 { opacity: 1; }
}
`

// nums = [2, 1, 4, 7, 3, 2]; the peak at index 3 (value 7) is the mountain centre.
const nums = [2, 1, 4, 7, 3, 2]
const X = i => 24 + i * 56
const base = 150
const H = v => v * 12

const Bars = ({ cls }) => nums.map((v, i) => (
  <g key={i}>
    <rect className={cls(i)} x={X(i)} y={base - H(v)} width={40} height={H(v)} rx={3} />
    <text className="ov1671-tx" x={X(i) + 20} y={base - H(v) - 6}>{v}</text>
    <text className="ov1671-lb" x={X(i) + 20} y={base + 14}>{i}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1671-root" role="img" aria-label="Find the peak with the longest rising run on its left and falling run on its right, then remove everything else.">
      <style>{css}</style>
      <svg viewBox="0 0 370 200" aria-hidden="true">
        <line x1={14} y1={base} x2={356} y2={base} stroke="var(--border)" strokeWidth={1.2} />
        <g className="ov1671-st ov1671-st0">
          <Bars cls={() => 'ov1671-bar'} />
          <text className="ov1671-cap" x={185} y={180}>Find a peak with a rise on its left and a fall on its right.</text>
        </g>
        <g className="ov1671-st ov1671-st1">
          <Bars cls={i => (i <= 3 && i >= 1 ? 'ov1671-up' : i === 0 ? 'ov1671-bar' : 'ov1671-bar')} />
          <text className="ov1671-cap" x={185} y={180}>Rising run into the peak 7: 1, 4, 7. Length 3.</text>
        </g>
        <g className="ov1671-st ov1671-st2">
          <Bars cls={i => (i >= 3 && i <= 5 ? 'ov1671-dn' : i === 0 ? 'ov1671-bar' : 'ov1671-bar')} />
          <text className="ov1671-cap" x={185} y={180}>Falling run out of 7: 7, 3, 2. Length 3.</text>
        </g>
        <g className="ov1671-st ov1671-st3">
          <Bars cls={i => (i === 3 ? 'ov1671-peak' : i === 0 ? 'ov1671-gone' : 'ov1671-up')} />
          <text className="ov1671-cap" x={185} y={180}>Keep 3 + 3 - 1 = 5 values. Remove the 2 at index 0. Answer: 1.</text>
        </g>
      </svg>
      <p className="ov1671-goal"><b>Goal:</b> keep the longest mountain (rise, then fall) and remove the fewest values.</p>
    </div>
  )
}
