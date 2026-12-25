// Overview visual for Problem 3770: add consecutive primes from 2 and keep the largest running sum that is itself prime and at most the limit.
const GOAL = 'Add consecutive primes from 2 and keep the largest running sum that is prime and within the limit'

const PR = [2, 3, 5, 7]

export default function OverviewVisual() {
  const sums = PR.map((_, i) => PR.slice(0, i + 1).reduce((total, p) => total + p, 0))
  return (
    <div className="ov3770" role="img" aria-label={GOAL}>
      <style>{`
.ov3770{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3770 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3770 .cell{fill:var(--surface);stroke:var(--border)}
.ov3770 .sum{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3770-sum 8s steps(1,end) infinite;opacity:.3}
.ov3770 .s1{animation-delay:0s}.ov3770 .s2{animation-delay:2s}.ov3770 .s3{animation-delay:4s}.ov3770 .s4{animation-delay:6s}
@keyframes ov3770-sum{0%,15%{opacity:.3}20%,40%{opacity:1}45%,100%{opacity:.3}}
.ov3770 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3770 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3770 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3770 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3770 *{animation:none!important}.ov3770 .sum{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Running sums of primes 2, 3, 5, 7: 2, 5, 10, 17</text>
        {PR.map((p, i) => (
          <g key={p} className={`sum s${i + 1}`}>
            <rect className="cell" x={30 + i * 100} y="32" width="86" height="34" rx="6" />
            <text className="txt" x={73 + i * 100} y="49">{p}</text>
            <text className="lbl" x={73 + i * 100} y="82">sum {sums[i]}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="112">Prime running sums (2, 5, 17) are candidates; 10 is not prime</text>
        <text className="lbl" x="220" y="134">Keep the largest qualifying one within the limit</text>
      </svg>
      <div className="cap">Extend the prime run one prime at a time and keep the best prime sum under the limit.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
