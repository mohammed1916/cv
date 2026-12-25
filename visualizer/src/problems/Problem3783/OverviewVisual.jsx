// Overview visual for Problem 3783: reverse the digits of n by repeated division by ten, then take the absolute difference with n.
const GOAL = 'Reverse the digits of n by repeated division by ten, then take the absolute difference'

const DIG = [4, 0, 7]

export default function OverviewVisual() {
  return (
    <div className="ov3783" role="img" aria-label={GOAL}>
      <style>{`
.ov3783{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3783 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3783 .cell{fill:var(--surface);stroke:var(--border)}
.ov3783 .pop{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3783-pop 8s steps(1,end) infinite}
.ov3783 .p1{animation-delay:0s}.ov3783 .p2{animation-delay:2.6s}.ov3783 .p3{animation-delay:5.2s}
@keyframes ov3783-pop{0%,25%{opacity:1}30%,100%{opacity:.25}}
.ov3783 .txt{font:600 14px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3783 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3783 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3783 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3783 *{animation:none!important}.ov3783 .pop{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">n = 407: peel the last digit with mod 10, shift, repeat</text>
        {DIG.map((d, i) => (
          <g key={i} className={`pop p${i + 1}`}>
            <rect className="cell" x={100 + i * 70} y="34" width="56" height="36" rx="6" />
            <text className="txt" x={128 + i * 70} y="52">{d}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="100">Reversed: 704, so |407 - 704| = 297</text>
        <text className="lbl" x="220" y="128">Each digit is taken off the end and pushed onto the reversed value</text>
      </svg>
      <div className="cap">Repeated division by ten peels off the last digit, which is appended to the reversed number.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
