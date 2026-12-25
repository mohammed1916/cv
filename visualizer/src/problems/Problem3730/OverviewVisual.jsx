// Overview visual for Problem 3730: alternate between the tallest and shortest unvisited blocks so each jump drops or climbs as far as possible.
const GOAL = 'Alternate between the tallest and shortest unvisited blocks to maximise each jump'

const H = [9, 2, 7, 4, 6]

export default function OverviewVisual() {
  return (
    <div className="ov3730" role="img" aria-label={GOAL}>
      <style>{`
.ov3730{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3730 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3730 .bar{fill:var(--surface);stroke:var(--border)}
.ov3730 .pick{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3730 .arc{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:120;stroke-dashoffset:120;animation:ov3730-arc 8s ease-in-out infinite}
@keyframes ov3730-arc{0%,10%{stroke-dashoffset:120}40%,100%{stroke-dashoffset:0}}
.ov3730 .txt{font:600 12px monospace;fill:var(--text);text-anchor:middle}
.ov3730 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3730 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3730 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3730 *{animation:none!important}.ov3730 .arc{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 160" aria-hidden="true">
        <text className="lbl" x="220" y="14">Block heights; start at tallest, jump to shortest, then back</text>
        {H.map((h, i) => (
          <g key={i}>
            <rect className={i === 0 || i === 1 ? 'pick' : 'bar'} x={40 + i * 80} y={130 - h * 9} width="54" height={h * 9} rx="4" />
            <text className="txt" x={67 + i * 80} y="148">{h}</text>
          </g>
        ))}
        <path className="arc" d="M67,100 Q147,40 227,100" />
        <text className="lbl" x="220" y="30">Each jump takes the largest remaining gap from the current side</text>
      </svg>
      <div className="cap">The tallest and shortest unvisited blocks alternate so every jump is as big as possible.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
