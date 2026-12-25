// Overview visual for Problem 3688: keep only the even values and OR them bit by bit, starting from zero.
const GOAL = 'OR together the even values, starting from zero'

const NUMS = [6, 3, 4, 5]

export default function OverviewVisual() {
  return (
    <div className="ov3688" role="img" aria-label={GOAL}>
      <style>{`
.ov3688{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3688 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3688 .cell{fill:var(--surface);stroke:var(--border)}
.ov3688 .even{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3688-keep 6s steps(1,end) infinite}
.ov3688 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3688 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
@keyframes ov3688-keep{0%,15%{opacity:.2}20%,100%{opacity:1}}
.ov3688 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3688 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3688 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 140" aria-hidden="true">
        <text className="lbl" x="220" y="14">Odd values are skipped; evens are OR-ed into the running result</text>
        {NUMS.map((v, i) => {
          const even = v % 2 === 0
          return (
            <g key={i}>
              <rect className={even ? 'even' : 'cell'} x={60 + i * 90} y="28" width="56" height="34" rx="6" />
              <text className="txt" x={88 + i * 90} y="45">{v}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="96">6 OR 4 = 6 (110 OR 100 = 110)</text>
        <text className="lbl" x="220" y="122">Empty set of evens gives 0</text>
      </svg>
      <div className="cap">Each even value is OR-ed into the result; odd values never change it.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
