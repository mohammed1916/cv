// Overview visual for Problem 3745: choose i < j < k to maximise nums[i] + nums[j] - nums[k], using the best prefix before each middle index.
const GOAL = 'Choose i < j < k to maximise the first two values minus the third'

const VALS = [6, 1, 8, 3, 2]

export default function OverviewVisual() {
  return (
    <div className="ov3745" role="img" aria-label={GOAL}>
      <style>{`
.ov3745{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3745 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3745 .cell{fill:var(--surface);stroke:var(--border)}
.ov3745 .best{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3745 .sub{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2}
.ov3745 .mid{animation:ov3745-mid 8s steps(1,end) infinite;opacity:.35}
@keyframes ov3745-mid{0%,40%{opacity:.35}45%,100%{opacity:1}}
.ov3745 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3745 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3745 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3745 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3745 *{animation:none!important}.ov3745 .mid{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Middle j is fixed; best i is the largest value before it</text>
        {VALS.map((v, i) => {
          const cls = i === 0 || i === 2 ? 'best' : i === 4 ? 'sub' : 'cell'
          return (
            <g key={i} className={i === 2 ? 'mid' : undefined}>
              <rect className={cls} x={30 + i * 80} y="36" width="56" height="34" rx="6" />
              <text className="txt" x={58 + i * 80} y="53">{v}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="102">i = 0 (6), j = 2 (8), k = 4 (2): 6 + 8 - 2 = 12</text>
        <text className="lbl" x="220" y="126">Scan once, keeping the best left value seen so far</text>
      </svg>
      <div className="cap">For each middle index, the best left partner is the largest value before it.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
