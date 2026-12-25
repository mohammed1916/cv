// Overview visual for Problem 3774: sort the numbers, then compare the sum of the k largest with the sum of the k smallest.
const GOAL = 'Sort the numbers and compare the sum of the k largest with the sum of the k smallest'

const VALS = [1, 8, 3, 6, 2]
const K = 2

export default function OverviewVisual() {
  const s = [...VALS].sort((a, b) => a - b)
  return (
    <div className="ov3774" role="img" aria-label={GOAL}>
      <style>{`
.ov3774{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3774 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3774 .cell{fill:var(--surface);stroke:var(--border)}
.ov3774 .lo{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2}
.ov3774 .hi{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3774-hi 7s steps(1,end) infinite}
@keyframes ov3774-hi{0%,40%{opacity:.4}45%,100%{opacity:1}}
.ov3774 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3774 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3774 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3774 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3774 *{animation:none!important}.ov3774 .hi{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Sorted: the {K} smallest are dashed, the {K} largest are shaded</text>
        {s.map((v, i) => {
          const low = i < K
          const high = i >= s.length - K
          return (
            <g key={i}>
              <rect className={high ? 'hi' : low ? 'lo' : 'cell'} x={30 + i * 80} y="36" width="58" height="34" rx="6" />
              <text className="txt" x={59 + i * 80} y="53">{v}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="104">Largest pair 8 + 6 = 14 against smallest pair 1 + 2 = 3</text>
        <text className="lbl" x="220" y="128">The comparison decides the answer for this k</text>
      </svg>
      <div className="cap">After sorting, the two ends give the extremes without checking every combination.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
