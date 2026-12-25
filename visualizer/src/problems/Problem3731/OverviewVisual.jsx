// Overview visual for Problem 3731: the smallest and largest values fix a range; every absent integer inside it is reported in order.
const GOAL = 'Report every missing integer between the smallest and largest values, in order'

const VALS = [2, 3, 6, 7]

export default function OverviewVisual() {
  const lo = Math.min(...VALS)
  const hi = Math.max(...VALS)
  return (
    <div className="ov3731" role="img" aria-label={GOAL}>
      <style>{`
.ov3731{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3731 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3731 .cell{fill:var(--surface);stroke:var(--border)}
.ov3731 .miss{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3731-miss 6s steps(1,end) infinite;opacity:.3}
.ov3731 .m1{animation-delay:0s}.ov3731 .m2{animation-delay:1.5s}
@keyframes ov3731-miss{0%,10%{opacity:.3}15%,100%{opacity:1}}
.ov3731 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3731 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3731 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3731 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3731 *{animation:none!important}.ov3731 .miss{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Smallest {lo} and largest {hi} fix the range; present values fill in</text>
        {Array.from({ length: hi - lo + 1 }, (_, k) => lo + k).map((v, i) => {
          const present = VALS.includes(v)
          return (
            <g key={v} className={present ? undefined : i === 1 ? 'm1' : 'm2'}>
              <rect className={present ? 'cell' : 'miss'} x={30 + i * 56} y="40" width="46" height="34" rx="6" />
              <text className="txt" x={53 + i * 56} y="57">{v}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="108">Absent 4 and 5 are reported in order</text>
        <text className="lbl" x="220" y="130">Sorting once makes the gaps easy to walk</text>
      </svg>
      <div className="cap">Walk the range from smallest to largest and report each value not present.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
