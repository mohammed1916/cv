// Overview visual for Problem 3702: if the whole array XORs to a nonzero value keep everything; otherwise drop one nonzero element.
const GOAL = 'Keep the whole array if its XOR is nonzero, otherwise drop one nonzero element'

const VALS = [3, 5, 6]

export default function OverviewVisual() {
  return (
    <div className="ov3702" role="img" aria-label={GOAL}>
      <style>{`
.ov3702{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3702 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3702 .cell{fill:var(--surface);stroke:var(--border)}
.ov3702 .drop{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3702-drop 7s steps(1,end) infinite}
@keyframes ov3702-drop{0%,40%{opacity:0}45%,100%{opacity:1}}
.ov3702 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3702 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3702 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3702 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3702 *{animation:none!important}.ov3702 .drop{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">XOR of 3, 5, 6 is 0, so one nonzero element must go</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className="cell" x={80 + i * 90} y="32" width="60" height="34" rx="6" />
            <text className="txt" x={110 + i * 90} y="49">{v}</text>
          </g>
        ))}
        <rect className="drop" x="170" y="26" width="60" height="46" rx="6" />
        <text className="lbl" x="220" y="104">Removing 3 leaves 5 XOR 6 = 3, which is nonzero</text>
        <text className="lbl" x="220" y="128">The first check decides; only one removal is ever needed</text>
      </svg>
      <div className="cap">Check the total XOR first; a zero total forces a single nonzero removal.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
