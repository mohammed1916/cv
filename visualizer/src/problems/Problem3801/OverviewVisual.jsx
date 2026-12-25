// Overview visual for Problem 3801: every merge history is a binary split of the lists; a subset DP finds the cheapest split.
const GOAL = 'Find the cheapest binary split of the lists with a subset dynamic program'

const LISTS = [['L1', 2], ['L2', 3], ['L3', 1]]

export default function OverviewVisual() {
  return (
    <div className="ov3801" role="img" aria-label={GOAL}>
      <style>{`
.ov3801{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3801 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3801 .cell{fill:var(--surface);stroke:var(--border)}
.ov3801 .left{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3801-l 8s steps(1,end) infinite}
@keyframes ov3801-l{0%,40%{opacity:1}45%,100%{opacity:.5}}
.ov3801 .line{stroke:var(--text-dim);stroke-width:1.5}
.ov3801 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3801 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3801 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3801 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3801 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each merge splits the set of lists into two groups; the DP scores each subset</text>
        <line className="line" x1="220" y1="30" x2="120" y2="64" />
        <line className="line" x1="220" y1="30" x2="320" y2="64" />
        <rect className="cell" x="150" y="8" width="140" height="18" rx="4" />
        {LISTS.map(([name, n], i) => (
          <g key={name}>
            <rect className={i === 0 ? 'left' : 'cell'} x={50 + i * 130} y="68" width="90" height="34" rx="6" />
            <text className="txt" x={95 + i * 130} y="85">{name} ({n})</text>
          </g>
        ))}
        <text className="lbl" x="220" y="122">Left group {'{L1}'} against right group {'{L2, L3}'}: each subset value is reused</text>
        <text className="lbl" x="220" y="142">The cheapest full split is the answer</text>
      </svg>
      <div className="cap">Every subset is scored once; a split combines two already-scored halves.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
