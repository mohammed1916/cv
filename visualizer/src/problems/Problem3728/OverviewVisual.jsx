// Overview visual for Problem 3728: prefix sums in a hash map let each right end look up the left ends whose sums match.
const GOAL = 'Use prefix sums in a hash map so each right end finds matching left ends at once'

const SUMS = [['0', 0], ['2', 1], ['5', 2], ['3', 3]]

export default function OverviewVisual() {
  return (
    <div className="ov3728" role="img" aria-label={GOAL}>
      <style>{`
.ov3728{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3728 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3728 .cell{fill:var(--surface);stroke:var(--border)}
.ov3728 .hit{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3728 .look{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3728-look 7s steps(1,end) infinite}
@keyframes ov3728-look{0%{transform:translateX(0)}50%{transform:translateX(70px)}100%{transform:translateX(0)}}
.ov3728 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3728 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3728 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3728 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3728 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Prefix sum to index in a map; a right end looks up sum minus target</text>
        {SUMS.map(([s], k) => (
          <g key={k}>
            <rect className={k === 2 ? 'hit' : 'cell'} x={40 + k * 100} y="34" width="76" height="36" rx="6" />
            <text className="txt" x={78 + k * 100} y="52">sum {s}</text>
          </g>
        ))}
        <rect className="look" x="36" y="28" width="84" height="48" rx="8" />
        <text className="lbl" x="220" y="104">Current prefix 5 needs an earlier prefix equal to 5 minus target</text>
        <text className="lbl" x="220" y="128">A hash lookup replaces a scan over all earlier left ends</text>
      </svg>
      <div className="cap">Store each prefix sum once; a right end subtracts the target and looks it up.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
