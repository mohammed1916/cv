// Overview visual for Problem 3698: try each cut; keep cuts where the left part strictly rises and the right part strictly falls, minimising the gap.
const GOAL = 'Choose a cut whose left part rises and right part falls, minimising the gap between their sums'

const VALS = [1, 3, 6, 4, 2]

export default function OverviewVisual() {
  return (
    <div className="ov3698" role="img" aria-label={GOAL}>
      <style>{`
.ov3698{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3698 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3698 .cell{fill:var(--surface);stroke:var(--border)}
.ov3698 .left{fill:color-mix(in srgb,var(--primary) 25%,transparent);stroke:var(--primary)}
.ov3698 .cut{stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3698-cut 8s steps(1,end) infinite}
@keyframes ov3698-cut{0%{transform:translateX(0)}25%{transform:translateX(60px)}50%{transform:translateX(120px)}75%{transform:translateX(180px)}100%{transform:translateX(0)}}
.ov3698 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3698 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3698 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3698 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3698 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">The cut slides; a valid cut needs a strict rise on the left and fall on the right</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className={i < 3 ? 'left' : 'cell'} x={50 + i * 66} y="50" width="52" height="34" rx="6" />
            <text className="txt" x={76 + i * 66} y="67">{v}</text>
          </g>
        ))}
        <line className="cut" x1="50" y1="40" x2="50" y2="96" />
        <text className="lbl" x="220" y="116">Shaded left side rises; the gap between the two sums is recorded</text>
        <text className="lbl" x="220" y="136">Keep the cut with the smallest recorded gap</text>
      </svg>
      <div className="cap">Each candidate cut is kept only when both sides have the required shape.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
