// Overview visual for Problem 3738: measure the non-decreasing run ending at each position and the one starting after it, then join them across a break.
const GOAL = 'Join the non-decreasing run ending at each position with the run starting after it'

const VALS = [1, 3, 2, 4, 6]

export default function OverviewVisual() {
  return (
    <div className="ov3738" role="img" aria-label={GOAL}>
      <style>{`
.ov3738{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3738 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3738 .cell{fill:var(--surface);stroke:var(--border)}
.ov3738 .left{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3738 .right{fill:color-mix(in srgb,var(--primary) 15%,transparent);stroke:var(--primary);stroke-dasharray:3 2}
.ov3738 .break{stroke:var(--text-dim);stroke-dasharray:4 3}
.ov3738 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3738 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3738 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3738 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3738 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">The break at 3 to 2 splits two non-decreasing runs</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className={i <= 1 ? 'left' : 'right'} x={40 + i * 80} y="36" width="56" height="34" rx="6" />
            <text className="txt" x={68 + i * 80} y="53">{v}</text>
          </g>
        ))}
        <line className="break" x1="184" y1="30" x2="184" y2="76" />
        <text className="lbl" x="220" y="104">Left run 1, 3 (length 2); right run 2, 4, 6 (length 3)</text>
        <text className="lbl" x="220" y="128">Join across the break: change one value to span both runs</text>
      </svg>
      <div className="cap">Measure runs from both sides of each break and take the longest join.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
