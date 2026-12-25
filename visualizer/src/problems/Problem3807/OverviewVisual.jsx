// Overview visual for Problem 3807: binary search the repair threshold; each test repairs the cheap edges and checks whether a shortest path is now within the limit.
const GOAL = 'Binary search the repair threshold, testing each by repairing cheap edges and checking the path'

const TEST = [['low', 1], ['mid', 4], ['high', 8]]

export default function OverviewVisual() {
  return (
    <div className="ov3807" role="img" aria-label={GOAL}>
      <style>{`
.ov3807{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3807 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3807 .cell{fill:var(--surface);stroke:var(--border)}
.ov3807 .hit{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3807 .bar{fill:var(--primary);transform-box:fill-box;transform-origin:left;animation:ov3807-bar 8s steps(4,end) infinite}
@keyframes ov3807-bar{0%{transform:scaleX(.1)}100%{transform:scaleX(1)}}
.ov3807 .track{fill:var(--surface);stroke:var(--border)}
.ov3807 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3807 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3807 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3807 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3807 *{animation:none!important}.ov3807 .bar{transform:none}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Search the threshold: a test that passes narrows the range down</text>
        <rect className="track" x="40" y="40" width="360" height="18" rx="5" />
        <rect className="bar" x="40" y="40" width="360" height="18" rx="5" />
        {TEST.map(([n, t], i) => (
          <g key={n}>
            <rect className={i === 1 ? 'hit' : 'cell'} x={60 + i * 140} y="78" width="110" height="34" rx="6" />
            <text className="txt" x={115 + i * 140} y="95">{n} = {t}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="132">Test mid: repair the edges up to it, then check the shortest path</text>
        <text className="lbl" x="220" y="146">Passing tests shrink the range from the top; failing ones lift the floor</text>
      </svg>
      <div className="cap">Each midpoint is tested by a feasibility check; the search halves until the smallest passing threshold remains.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
