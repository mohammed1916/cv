// Overview visual for Problem 3766: each element moves up or down by one per operation; for each element find the nearest positive integer target.
const GOAL = 'For each element, find the nearest positive integer it can reach in steps of one'

const VALS = [3, 0, 2]

export default function OverviewVisual() {
  return (
    <div className="ov3766" role="img" aria-label={GOAL}>
      <style>{`
.ov3766{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3766 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3766 .cell{fill:var(--surface);stroke:var(--border)}
.ov3766 .tgt{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3766-tgt 8s steps(1,end) infinite}
@keyframes ov3766-tgt{0%,40%{opacity:.3}45%,100%{opacity:1}}
.ov3766 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3766 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3766 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3766 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3766 *{animation:none!important}.ov3766 .tgt{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each value steps toward the nearest positive integer target</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className="cell" x={40 + i * 130} y="40" width="60" height="34" rx="6" />
            <text className="txt" x={70 + i * 130} y="57">{v}</text>
            <rect className="tgt" x={150 + i * 130} y="40" width="40" height="34" rx="6" />
            <text className="txt" x={170 + i * 130} y="57">{Math.max(1, v)}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">0 must rise to the nearest positive target 1</text>
        <text className="lbl" x="220" y="128">Each element's cost is its distance to that target</text>
      </svg>
      <div className="cap">Each value's cost is its step distance to the nearest positive target.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
