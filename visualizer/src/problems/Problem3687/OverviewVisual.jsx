// Overview visual for Problem 3687: a late fee grows by tier: one flat fee for one day, double the days to five, triple beyond that.
const GOAL = 'Sum each late book fee using its tier: flat, doubled, or tripled'

const DAYS = [1, 3, 7]

export default function OverviewVisual() {
  return (
    <div className="ov3687" role="img" aria-label={GOAL}>
      <style>{`
.ov3687{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3687 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3687 .bar{fill:var(--surface);stroke:var(--border)}
.ov3687 .fill{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);transform-box:fill-box;transform-origin:left;animation:ov3687-grow 8s ease-in-out infinite}
.ov3687 .txt{font:600 12px monospace;fill:var(--text);dominant-baseline:middle}
.ov3687 .lbl{font:12px sans-serif;fill:var(--text-dim)}
@keyframes ov3687-grow{0%,10%{transform:scaleX(0)}40%,100%{transform:scaleX(1)}}
.ov3687 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3687 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3687 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="10" y="14">Days late, and the fee it earns per tier</text>
        {DAYS.map((d, i) => {
          const fee = d === 1 ? 1 : d <= 5 ? d * 2 : d * 3
          return (
            <g key={d}>
              <text className="lbl" x="10" y={42 + i * 34}>{d} day{d > 1 ? 's' : ''}</text>
              <rect className="bar" x="110" y={30 + i * 34} width="300" height="22" rx="5" />
              <rect className="fill" x="110" y={30 + i * 34} width={Math.min(fee * 10, 300)} height="22" rx="5" />
              <text className="txt" x="120" y={41 + i * 34}>fee {fee}</text>
            </g>
          )
        })}
        <text className="lbl" x="10" y="140">1 day: flat 1. 2 to 5 days: days x 2. Over 5: days x 3.</text>
      </svg>
      <div className="cap">Each book's fee bar grows with its tier; the total is the sum of all bars.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
