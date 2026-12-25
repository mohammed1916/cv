// Overview visual for Problem 3729: group equal values into runs; a distinct subarray is a value sequence, so partial first and last runs are counted with full middle runs.
const GOAL = 'Count distinct value sequences by grouping equal values into runs'

const RUNS = [['2', 2], ['5', 3], ['1', 1]]

export default function OverviewVisual() {
  return (
    <div className="ov3729" role="img" aria-label={GOAL}>
      <style>{`
.ov3729{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3729 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3729 .cell{fill:var(--surface);stroke:var(--border)}
.ov3729 .run{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary)}
.ov3729 .part{animation:ov3729-part 8s steps(1,end) infinite;opacity:.35}
@keyframes ov3729-part{0%,40%{opacity:.35}45%,100%{opacity:1}}
.ov3729 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3729 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3729 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3729 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3729 *{animation:none!important}.ov3729 .part{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Runs of equal values: 2 2 | 5 5 5 | 1</text>
        {RUNS.map(([v, len], r) => {
          let x = 40
          for (let k = 0; k < r; k++) x += RUNS[k][1] * 46 + 18
          return Array.from({ length: len }, (_, i) => (
            <g key={r + '-' + i} className={r === 1 && i === 0 ? 'part' : undefined}>
              <rect className={r === 1 ? 'run' : 'cell'} x={x + i * 46} y="36" width="40" height="36" rx="6" />
              <text className="txt" x={x + i * 46 + 20} y="54">{v}</text>
            </g>
          ))
        })}
        <text className="lbl" x="220" y="104">A partial first run and a full middle run give new distinct sequences</text>
        <text className="lbl" x="220" y="126">Each run boundary is a place where counts change</text>
      </svg>
      <div className="cap">Run boundaries decide how many new distinct sequences each start position adds.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
