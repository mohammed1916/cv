// Overview visual for Problem 3754: join the nonzero digits of n in order into x, sum n's digits, and return x times that sum.
const GOAL = 'Join the nonzero digits into one number, then multiply by the digit sum'

const DIG = ['3', '0', '4', '1']

export default function OverviewVisual() {
  return (
    <div className="ov3754" role="img" aria-label={GOAL}>
      <style>{`
.ov3754{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3754 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3754 .cell{fill:var(--surface);stroke:var(--border)}
.ov3754 .keep{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3754 .gone{opacity:.25}
.ov3754 .join{animation:ov3754-join 8s ease-in-out infinite}
@keyframes ov3754-join{0%,20%{transform:translateX(0)}60%,100%{transform:translateX(0)}}
.ov3754 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3754 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3754 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3754 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3754 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Digits of n = 3041: nonzero ones join into 341; digit sum is 8</text>
        {DIG.map((d, i) => (
          <g key={i} className={d === '0' ? 'gone' : 'join'}>
            <rect className={d === '0' ? 'cell' : 'keep'} x={60 + i * 80} y="34" width="56" height="36" rx="6" />
            <text className="txt" x={88 + i * 80} y="52">{d}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">x = 341, digit sum = 8, answer = 341 x 8 = 2728</text>
        <text className="lbl" x="220" y="128">Only nonzero digits join x; every digit counts in the sum</text>
      </svg>
      <div className="cap">Zeros drop out of the joined number but still count toward the digit sum.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
