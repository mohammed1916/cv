// Overview visual for Problem 3795: slide a window over the array, count each distinct value once, and shrink it while the distinct sum stays over the limit.
const GOAL = 'Slide a window counting each distinct value once, shrinking while the distinct sum stays too high'

const VALS = [3, 1, 3, 2, 5]

export default function OverviewVisual() {
  return (
    <div className="ov3795" role="img" aria-label={GOAL}>
      <style>{`
.ov3795{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3795 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3795 .cell{fill:var(--surface);stroke:var(--border)}
.ov3795 .dup{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2;opacity:.5}
.ov3795 .win{fill:none;stroke:var(--primary);stroke-width:2;animation:ov3795-win 8s steps(1,end) infinite}
@keyframes ov3795-win{0%{transform:translateX(0)}50%{transform:translateX(90px)}100%{transform:translateX(0)}}
.ov3795 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3795 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3795 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3795 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3795 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each distinct value counts once in the window's sum; repeats are dashed</text>
        {VALS.map((v, i) => {
          const seen = VALS.indexOf(v) !== i
          return (
            <g key={i}>
              <rect className={seen ? 'dup' : 'cell'} x={40 + i * 76} y="40" width="60" height="36" rx="6" />
              <text className="txt" x={70 + i * 76} y="58">{v}</text>
            </g>
          )
        })}
        <rect className="win" x="32" y="32" width="160" height="52" rx="8" />
        <text className="lbl" x="220" y="108">Window 3, 1, 3: distinct sum 3 + 1 = 4 (the repeat is not counted twice)</text>
        <text className="lbl" x="220" y="130">Shrink from the left while the distinct sum stays over the limit</text>
      </svg>
      <div className="cap">Repeats add nothing; the window shrinks from the left until its distinct sum fits.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
