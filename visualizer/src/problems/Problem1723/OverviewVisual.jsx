const css = `
.ov1723-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1723-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1723-st { opacity: 0; animation: ov1723-fade 12s linear infinite; }
.ov1723-st1 { animation-delay: 3s; }
.ov1723-st2 { animation-delay: 6s; }
.ov1723-st3 { animation-delay: 9s; }
@keyframes ov1723-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1723-bar { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 1.2; }
.ov1723-lane { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1723-peak { fill: var(--primary); fill-opacity: .7; stroke: var(--primary); stroke-width: 1.8; }
.ov1723-tx { fill: var(--text); font: 700 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1723-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: start; dominant-baseline: middle; }
.ov1723-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1723-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1723-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1723-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1723-st { animation: none; opacity: 0; }
  .ov1723-st3 { opacity: 1; }
}
`

// jobs = [3, 3, 2], k = 3 workers. Sort jobs largest first. Each worker's load is the sum of its jobs.
// The goal is the smallest possible largest load (the peak). Here every worker takes one job, so the peak is 3.
const LANE_Y = w => 26 + w * 40
// lanes[w] lists the job sizes given to worker w. Each job is a block; the number at the right is the load.
const Lanes = ({ lanes, cls = () => 'ov1723-bar' }) => lanes.map((jobs, w) => (
  <g key={w}>
    <text className="ov1723-lb" x={8} y={LANE_Y(w) + 14}>{`worker ${w + 1}`}</text>
    <rect className="ov1723-lane" x={80} y={LANE_Y(w)} width={220} height={28} rx={5} />
    {jobs.map((size, j) => (
      <rect key={j} className={cls(w)} x={84 + j * 46} y={LANE_Y(w) + 4} width={size * 14} height={20} rx={4} />
    ))}
    <text className="ov1723-tx" x={290} y={LANE_Y(w) + 14}>{jobs.reduce((s, v) => s + v, 0)}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1723-root" role="img" aria-label="Hand jobs to workers by backtracking; prune branches whose peak load cannot beat the best peak found so far.">
      <style>{css}</style>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <g className="ov1723-st ov1723-st0">
          <Lanes lanes={[[], [], []]} />
          <text className="ov1723-cap" x={160} y={138}>Jobs sorted: 3, 3, 2. Start with all workers empty.</text>
        </g>
        <g className="ov1723-st ov1723-st1">
          <Lanes lanes={[[3], [3], []]} />
          <text className="ov1723-cap" x={160} y={138}>Job 3 to worker 1, job 3 to worker 2, then the 2 is next.</text>
        </g>
        <g className="ov1723-st ov1723-st2">
          <Lanes lanes={[[3], [3], [2]]} />
          <text className="ov1723-cap" x={160} y={138}>Each worker holds one job: peak 3, the best possible.</text>
        </g>
        <g className="ov1723-st ov1723-st3">
          <Lanes lanes={[[3], [3], [2]]} cls={() => 'ov1723-peak'} />
          <text className="ov1723-cap" x={160} y={138}>Goal: smallest possible largest load, here 3.</text>
        </g>
      </svg>
      <p className="ov1723-goal"><b>Goal:</b> split the jobs among k workers so the busiest worker has the least total work.</p>
    </div>
  )
}
