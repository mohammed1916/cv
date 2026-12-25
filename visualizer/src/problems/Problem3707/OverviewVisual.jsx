// Overview visual for Problem 3707: letters score by alphabet position; a cut splits the string into two halves with equal score.
const GOAL = 'Find a cut where the left letter scores equal half the total'

const LET = ['a', 'c', 'b', 'd']

export default function OverviewVisual() {
  return (
    <div className="ov3707" role="img" aria-label={GOAL}>
      <style>{`
.ov3707{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3707 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3707 .cell{fill:var(--surface);stroke:var(--border)}
.ov3707 .left{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3707 .cut{stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3707-cut 8s steps(1,end) infinite}
@keyframes ov3707-cut{0%{transform:translateX(0)}33%{transform:translateX(80px)}66%{transform:translateX(160px)}100%{transform:translateX(0)}}
.ov3707 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3707 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3707 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3707 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3707 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Scores a=1, b=2, c=3, d=4; total 10, so the target left score is 5</text>
        {LET.map((c, i) => (
          <g key={i}>
            <rect className={i < 2 ? 'left' : 'cell'} x={60 + i * 90} y="50" width="60" height="34" rx="6" />
            <text className="txt" x={90 + i * 90} y="67">{c}</text>
          </g>
        ))}
        <line className="cut" x1="60" y1="40" x2="60" y2="96" />
        <text className="lbl" x="220" y="116">Left shaded side scores a + c = 4; the cut moves until the left sum hits the target</text>
        <text className="lbl" x="220" y="138">Exact half is needed, so every cut position is checked</text>
      </svg>
      <div className="cap">Slide the cut and compare the left score with exactly half of the total.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
