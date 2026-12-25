// Overview visual for Problem 3725: count picks divisible by each d, then combine those counts with Mobius inversion to get exact-gcd counts.
const GOAL = 'Count picks whose gcd is exactly d by combining divisible counts with Mobius inversion'

const DIVS = [1, 2, 3, 6]

export default function OverviewVisual() {
  return (
    <div className="ov3725" role="img" aria-label={GOAL}>
      <style>{`
.ov3725{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3725 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3725 .cell{fill:var(--surface);stroke:var(--border)}
.ov3725 .big{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3725-big 8s steps(1,end) infinite}
@keyframes ov3725-big{0%,40%{opacity:.4}45%,100%{opacity:1}}
.ov3725 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3725 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3725 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3725 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3725 *{animation:none!important}.ov3725 .big{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Divisible counts for d = 1, 2, 3, 6 feed a subtraction</text>
        {DIVS.map((d, i) => (
          <g key={d}>
            <rect className={d === 6 ? 'big' : 'cell'} x={40 + i * 95} y="32" width="76" height="36" rx="6" />
            <text className="txt" x={78 + i * 95} y="50">d = {d}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="100">Exact count for 6 = divisible by 6 minus the multiples of 12, 18, ...</text>
        <text className="lbl" x="220" y="122">Mobius weights carry the subtraction in one sweep</text>
        <text className="lbl" x="220" y="142">Sum exact counts times their weights</text>
      </svg>
      <div className="cap">Count the multiples of each d, then subtract the larger multiples the Mobius weights remove.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
