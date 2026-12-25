// Overview visual for Problem 3709: arrivals are sorted, so prefix sums plus binary search answer each range query.
const GOAL = 'Answer range queries with prefix sums and binary search on sorted times'

const TIMES = [2, 5, 9, 14, 20]

export default function OverviewVisual() {
  return (
    <div className="ov3709" role="img" aria-label={GOAL}>
      <style>{`
.ov3709{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3709 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3709 .cell{fill:var(--surface);stroke:var(--border)}
.ov3709 .inq{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3709 .bracket{fill:none;stroke:var(--primary);stroke-width:2;animation:ov3709-br 7s steps(1,end) infinite}
@keyframes ov3709-br{0%{transform:translateX(0)}50%{transform:translateX(120px)}100%{transform:translateX(0)}}
.ov3709 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3709 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3709 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3709 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3709 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Sorted times with prefix sums above; a range query brackets two indices</text>
        {TIMES.map((t, i) => (
          <g key={i}>
            <rect className={i >= 1 && i <= 3 ? 'inq' : 'cell'} x={40 + i * 76} y="60" width="60" height="34" rx="6" />
            <text className="txt" x={70 + i * 76} y="77">{t}</text>
          </g>
        ))}
        <rect className="bracket" x="100" y="52" width="150" height="50" rx="8" />
        <text className="lbl" x="220" y="128">Binary search finds the first and last index in the range</text>
        <text className="lbl" x="220" y="144">Prefix difference gives the total in O(1)</text>
      </svg>
      <div className="cap">Binary search locates the range ends; the prefix sums give the total without rescanning.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
