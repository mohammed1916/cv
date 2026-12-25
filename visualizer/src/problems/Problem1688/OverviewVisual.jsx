const css = `
.ov1688-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1688-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1688-st { opacity: 0; animation: ov1688-fade 12s linear infinite; }
.ov1688-st1 { animation-delay: 3s; }
.ov1688-st2 { animation-delay: 6s; }
.ov1688-st3 { animation-delay: 9s; }
@keyframes ov1688-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1688-team { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1688-win { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.6; }
.ov1688-out { fill: none; stroke: var(--border); stroke-dasharray: 4 3; }
.ov1688-match { fill: none; stroke: var(--primary); stroke-width: 1.6; }
.ov1688-tx { fill: var(--text); font: 700 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1688-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1688-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1688-count { fill: var(--text); font: 700 22px system-ui, sans-serif; text-anchor: middle; }
.ov1688-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1688-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1688-st { animation: none; opacity: 0; }
  .ov1688-st3 { opacity: 1; }
}
`

// n = 5 teams. Every match removes exactly one team, so the answer is n - 1 = 4.
const Teams = ({ n, cls = () => 'ov1688-team' }) => Array.from({ length: n }, (_, i) => (
  <g key={i}>
    <circle className={cls(i)} cx={40 + i * 56} cy={44} r={18} />
    <text className="ov1688-tx" x={40 + i * 56} y={44}>{`T${i + 1}`}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1688-root" role="img" aria-label="Pair teams in each round; every match eliminates one team, and odd teams get a bye. Count the matches until one team remains.">
      <style>{css}</style>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <g className="ov1688-st ov1688-st0">
          <Teams n={5} />
          <text className="ov1688-count" x={160} y={100}>matches: 0</text>
          <text className="ov1688-cap" x={160} y={136}>5 teams enter. Each match knocks out one team.</text>
        </g>
        <g className="ov1688-st ov1688-st1">
          <Teams n={5} cls={i => (i === 4 ? 'ov1688-win' : 'ov1688-team')} />
          <path className="ov1688-match" d="M22 44 Q 64 10 106 44 M134 44 Q 176 10 218 44" />
          <text className="ov1688-count" x={160} y={100}>matches: 2</text>
          <text className="ov1688-cap" x={160} y={136}>Round 1: 2 matches. T5 gets a bye and advances. 3 teams left.</text>
        </g>
        <g className="ov1688-st ov1688-st2">
          <Teams n={3} cls={i => (i === 2 ? 'ov1688-win' : 'ov1688-team')} />
          <path className="ov1688-match" d="M22 44 Q 64 10 106 44" />
          <text className="ov1688-count" x={160} y={100}>matches: 3</text>
          <text className="ov1688-cap" x={160} y={136}>Round 2: 1 match, then 2 teams remain.</text>
        </g>
        <g className="ov1688-st ov1688-st3">
          <Teams n={1} cls={() => 'ov1688-win'} />
          <text className="ov1688-count" x={160} y={100}>matches: 4</text>
          <text className="ov1688-cap" x={160} y={136}>Final: one team remains. Goal reached: 4 matches.</text>
        </g>
      </svg>
      <p className="ov1688-goal"><b>Goal:</b> count the matches needed to leave one winner among n teams.</p>
    </div>
  )
}
