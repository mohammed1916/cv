const css = `
.ov1743-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1743-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1743-st { opacity: 0; animation: ov1743-fade 12s linear infinite; }
.ov1743-st1 { animation-delay: 3s; }
.ov1743-st2 { animation-delay: 6s; }
.ov1743-st3 { animation-delay: 9s; }
@keyframes ov1743-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1743-edge { stroke: var(--border); stroke-width: 2; }
.ov1743-walk { stroke: var(--primary); stroke-width: 3; }
.ov1743-n { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1743-end { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.8; }
.ov1743-seen { fill: var(--primary); fill-opacity: .7; stroke: var(--primary); stroke-width: 2; }
.ov1743-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1743-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1743-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1743-big { fill: var(--text); font: 700 18px ui-monospace, monospace; text-anchor: middle; }
.ov1743-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1743-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1743-st { animation: none; opacity: 0; }
  .ov1743-st3 { opacity: 1; }
}
`

// Adjacent pairs: (2, 1), (3, 4), (3, 2). Each value appears in the pairs; the array is a path 4 - 3 - 2 - 1.
// The two values that appear only once are the ends: 4 and 1.
const P = { 4: [40, 60], 3: [120, 60], 2: [200, 60], 1: [280, 60] }
const E = [[4, 3], [3, 2], [2, 1]]
const Path = ({ cls = () => 'ov1743-n', walk = [] }) => (
  <g>
    {E.map(([a, b]) => {
      const on = walk.some(([x, y]) => (x === a && y === b) || (x === b && y === a))
      return <line key={`${a}${b}`} className={on ? 'ov1743-walk' : 'ov1743-edge'} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} />
    })}
    {Object.keys(P).map(k => (
      <g key={k}>
        <circle className={cls(Number(k))} cx={P[k][0]} cy={P[k][1]} r={16} />
        <text className="ov1743-tx" x={P[k][0]} y={P[k][1]}>{k}</text>
      </g>
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1743-root" role="img" aria-label="Find the two values that appear in only one pair, then walk from one end, always moving to the neighbour not yet visited.">
      <style>{css}</style>
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <g className="ov1743-st ov1743-st0">
          <Path />
          <text className="ov1743-cap" x={160} y={112}>Pairs: (2, 1), (3, 4), (3, 2). Each value links to neighbours.</text>
        </g>
        <g className="ov1743-st ov1743-st1">
          <Path cls={k => (k === 4 || k === 1 ? 'ov1743-end' : 'ov1743-n')} />
          <text className="ov1743-cap" x={160} y={112}>4 and 1 appear in only one pair: they are the two ends.</text>
        </g>
        <g className="ov1743-st ov1743-st2">
          <Path cls={k => (k === 4 || k === 3 ? 'ov1743-seen' : 'ov1743-n')} walk={[[4, 3]]} />
          <text className="ov1743-cap" x={160} y={112}>Start at 4, then 3, then 2, then 1 (next not yet used).</text>
        </g>
        <g className="ov1743-st ov1743-st3">
          <Path cls={() => 'ov1743-seen'} walk={[[4, 3], [3, 2], [2, 1]]} />
          <text className="ov1743-big" x={160} y={40}>[4, 3, 2, 1]</text>
          <text className="ov1743-cap" x={160} y={112}>Goal: rebuild the array from its adjacent pairs.</text>
        </g>
      </svg>
      <p className="ov1743-goal"><b>Goal:</b> rebuild the original array of distinct values from its unordered adjacent pairs.</p>
    </div>
  )
}
