// Overview visual for Problem 3736: raise every value toward the largest one; each value contributes its gap to the maximum.
const GOAL = 'Raise every value to the largest one and add up each value\'s gap to the maximum'

const VALS = [3, 7, 5, 2]

export default function OverviewVisual() {
  const top = Math.max(...VALS)
  return (
    <div className="ov3736" role="img" aria-label={GOAL}>
      <style>{`
.ov3736{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3736 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3736 .bar{fill:var(--surface);stroke:var(--border)}
.ov3736 .gap{fill:color-mix(in srgb,var(--primary) 35%,transparent);stroke:var(--primary);transform-box:fill-box;transform-origin:bottom;animation:ov3736-rise 7s ease-in-out infinite}
@keyframes ov3736-rise{0%,20%{transform:scaleY(0)}60%,100%{transform:scaleY(1)}}
.ov3736 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3736 .txt{font:600 12px monospace;fill:var(--text);text-anchor:middle}
.ov3736 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3736 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3736 *{animation:none!important}.ov3736 .gap{transform:none}}
`}</style>
      <svg viewBox="0 0 440 160" aria-hidden="true">
        <text className="lbl" x="220" y="14">Dashed line is the maximum {top}; shaded gaps are what each value must gain</text>
        <line x1="30" y1={130 - top * 10} x2="410" y2={130 - top * 10} stroke="var(--primary)" strokeDasharray="4 3" />
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className="bar" x={50 + i * 90} y={130 - v * 10} width="50" height={v * 10} rx="4" />
            <rect className="gap" x={50 + i * 90} y={130 - top * 10} width="50" height={(top - v) * 10} rx="4" />
            <text className="txt" x={75 + i * 90} y="145">{v}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="158">Total raise is the sum of the shaded gaps</text>
      </svg>
      <div className="cap">Each value is lifted to the largest, and the shaded gaps are added up.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
