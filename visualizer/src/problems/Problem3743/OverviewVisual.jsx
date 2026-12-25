// Overview visual for Problem 3743: cut the circle at every start, then split the line into at most k pieces to maximise the sum of rewards.
const GOAL = 'Cut the circle at every start, then split the line into at most k pieces for the best reward'

const VALS = [3, -1, 4, 2, -2, 5]

export default function OverviewVisual() {
  return (
    <div className="ov3743" role="img" aria-label={GOAL}>
      <style>{`
.ov3743{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3743 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3743 .cell{fill:var(--surface);stroke:var(--border)}
.ov3743 .good{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3743 .cut{stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3743-cut 9s steps(1,end) infinite}
@keyframes ov3743-cut{0%{transform:rotate(0deg)}50%{transform:rotate(120deg)}100%{transform:rotate(0deg)}}
.ov3743 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3743 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3743 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3743 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3743 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Values around a circle; the cut chooses where the line starts</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className={v > 0 ? 'good' : 'cell'} x={30 + i * 68} y="40" width="54" height="34" rx="6" />
            <text className="txt" x={57 + i * 68} y="57">{v}</text>
          </g>
        ))}
        <line className="cut" x1="30" y1="106" x2="410" y2="106" />
        <text className="lbl" x="220" y="128">Split the line into at most k pieces; keep the positive parts</text>
        <text className="lbl" x="220" y="144">Best cut start gives the largest total</text>
      </svg>
      <div className="cap">Try each starting point on the circle, then pick at most k pieces of the resulting line.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
