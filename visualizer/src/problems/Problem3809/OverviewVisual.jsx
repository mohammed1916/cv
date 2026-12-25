// Overview visual for Problem 3809: keep towers within a Manhattan radius of a centre, then choose the highest quality within the allowed set.
const GOAL = 'Keep towers within a Manhattan radius of the centre, then pick the highest quality'

const TOWERS = [[1, 1, 5], [4, 0, 9], [6, 4, 7]]

export default function OverviewVisual() {
  const cx = 60
  const cy = 90
  return (
    <div className="ov3809" role="img" aria-label={GOAL}>
      <style>{`
.ov3809{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3809 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3809 .diamond{fill:color-mix(in srgb,var(--primary) 12%,transparent);stroke:var(--primary);stroke-dasharray:4 3}
.ov3809 .tower{fill:var(--surface);stroke:var(--border)}
.ov3809 .in{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3809 .txt{font:600 12px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3809 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3809 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3809 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3809 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 180" aria-hidden="true">
        <text className="lbl" x="220" y="14">Diamond = Manhattan radius around the centre; inside towers are candidates</text>
        <polygon className="diamond" points={`${cx},${cy - 60} ${cx + 60},${cy} ${cx},${cy + 60} ${cx - 60},${cy}`} />
        <circle className="tower" cx={cx} cy={cy} r="5" />
        {TOWERS.map(([x, y, q], i) => {
          const px = cx + x * 22
          const py = cy - y * 22
          const inside = Math.abs(x) + Math.abs(y) <= 2
          return (
            <g key={i}>
              <circle className={inside ? 'in' : 'tower'} cx={px} cy={py} r="14" />
              <text className="txt" x={px} y={py}>q{q}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="168">Towers outside the diamond are dropped; the best quality inside wins</text>
      </svg>
      <div className="cap">Filter by distance first, then take the highest quality among the remaining towers.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
