// Overview visual for Problem 3810: one operation picks a value x and overwrites every maximal run equal to x with the target; find the fewest operations.
const GOAL = 'Overwrite maximal runs of one value at a time until the array matches the target'

const RUNS = [[2, 2], [5, 1], [2, 3]]

export default function OverviewVisual() {
  return (
    <div className="ov3810" role="img" aria-label={GOAL}>
      <style>{`
.ov3810{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3810 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3810 .cell{fill:var(--surface);stroke:var(--border)}
.ov3810 .pick{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3810-pick 8s steps(1,end) infinite}
@keyframes ov3810-pick{0%,40%{opacity:1}45%,100%{opacity:.35}}
.ov3810 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3810 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3810 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3810 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3810 *{animation:none!important}.ov3810 .pick{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Maximal runs: a whole run of one value is overwritten in one operation</text>
        {RUNS.reduce((acc, [v, len], r) => {
          const start = acc.length ? acc[acc.length - 1].end : 0
          acc.push({ v, len, start, end: start + len, r })
          return acc
        }, []).flatMap(run => Array.from({ length: run.len }, (_, k) => (
          <g key={run.start + '-' + k}>
            <rect className={run.v === 2 ? 'pick' : 'cell'} x={40 + (run.start + k) * 60} y="40" width="50" height="36" rx="6" />
            <text className="txt" x={65 + (run.start + k) * 60} y="58">{run.v}</text>
          </g>
        )))}
        <text className="lbl" x="220" y="112">Overwrite the run of 2s (length 2) in one operation</text>
        <text className="lbl" x="220" y="134">Repeat on the next maximal run until the array matches</text>
      </svg>
      <div className="cap">Each operation rewrites one whole run at once; runs are counted in the order they become uniform.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
