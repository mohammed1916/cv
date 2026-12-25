// Overview visual for Problem 3726: read the decimal digits left to right, drop zeros, and read the kept digits back as one integer.
const GOAL = 'Keep the nonzero digits in order and read them back as one number'

const DIG = ['4', '0', '7', '0', '2']

export default function OverviewVisual() {
  return (
    <div className="ov3726" role="img" aria-label={GOAL}>
      <style>{`
.ov3726{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3726 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3726 .cell{fill:var(--surface);stroke:var(--border)}
.ov3726 .keep{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3726 .gone{opacity:.25}
.ov3726 .scan{stroke:var(--primary);stroke-width:2;animation:ov3726-scan 8s steps(5,end) infinite}
@keyframes ov3726-scan{0%{transform:translateX(0)}100%{transform:translateX(320px)}}
.ov3726 .txt{font:600 14px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3726 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3726 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3726 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3726 *{animation:none!important}.ov3726 .scan{transform:none}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Digits 4 0 7 0 2: zeros are skipped</text>
        {DIG.map((d, i) => (
          <g key={i} className={d === '0' ? 'gone' : undefined}>
            <rect className={d === '0' ? 'cell' : 'keep'} x={50 + i * 76} y="34" width="56" height="36" rx="6" />
            <text className="txt" x={78 + i * 76} y="52">{d}</text>
          </g>
        ))}
        <line className="scan" x1="50" y1="26" x2="50" y2="78" />
        <text className="lbl" x="220" y="102">Kept digits 4, 7, 2 join into 472</text>
        <text className="lbl" x="220" y="126">Read left to right, so order is preserved</text>
      </svg>
      <div className="cap">Scan the digits once, keep the nonzero ones, and join them into a single number.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
