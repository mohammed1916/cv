// Overview visual for Problem 3723: the square is largest when digits sit at the extremes, so fill with as many 9s as the digit sum allows.
const GOAL = 'Fill the digits with as many 9s as the sum allows to maximise the square'

const DIG = [9, 9, 4]

export default function OverviewVisual() {
  return (
    <div className="ov3723" role="img" aria-label={GOAL}>
      <style>{`
.ov3723{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3723 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3723 .cell{fill:var(--surface);stroke:var(--border)}
.ov3723 .nine{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3723 .fillbar{fill:var(--primary);transform-box:fill-box;transform-origin:left;animation:ov3723-fill 7s ease-in-out infinite}
@keyframes ov3723-fill{0%{transform:scaleX(0)}50%,100%{transform:scaleX(1)}}
.ov3723 .txt{font:600 14px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3723 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3723 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3723 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3723 *{animation:none!important}.ov3723 .fillbar{transform:none}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Digit sum fixes the budget; place the largest digits first</text>
        {DIG.map((d, i) => (
          <g key={i}>
            <rect className={d === 9 ? 'nine' : 'cell'} x={100 + i * 70} y="32" width="56" height="36" rx="6" />
            <text className="txt" x={128 + i * 70} y="50">{d}</text>
          </g>
        ))}
        <rect className="cell" x="60" y="82" width="320" height="14" rx="5" />
        <rect className="fillbar" x="60" y="82" width="260" height="14" rx="5" />
        <text className="lbl" x="220" y="118">Each 9 uses the full budget; one smaller digit takes the leftover</text>
        <text className="lbl" x="220" y="140">Largest arrangement of digits gives the largest square</text>
      </svg>
      <div className="cap">Pour the digit budget into 9s first; the leftover goes to a single smaller digit.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
