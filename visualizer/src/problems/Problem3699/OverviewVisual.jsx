// Overview visual for Problem 3699: count zigzag arrays by last value and whether the last step went up or down.
const GOAL = 'Count zigzag arrays by their last value and last direction'

const LAST = [1, 2, 3]

export default function OverviewVisual() {
  return (
    <div className="ov3699" role="img" aria-label={GOAL}>
      <style>{`
.ov3699{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3699 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3699 .cell{fill:var(--surface);stroke:var(--border)}
.ov3699 .zig{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:200;animation:ov3699-zig 7s linear infinite}
@keyframes ov3699-zig{0%{stroke-dashoffset:200}100%{stroke-dashoffset:0}}
.ov3699 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3699 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3699 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3699 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3699 *{animation:none!important}.ov3699 .zig{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each step must alternate up and down</text>
        <path className="zig" d="M60,110 L130,50 L200,110 L270,50 L340,110" />
        {LAST.map((v, i) => (
          <g key={v}>
            <circle className="cell" cx={60 + i * 140} cy="110" r="14" />
            <text className="txt" x={60 + i * 140} y="110">{v}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="142">Track ways per last value, split by whether the last step went up or down</text>
      </svg>
      <div className="cap">Each value's count splits into up-ending and down-ending, and the next step flips the direction.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
