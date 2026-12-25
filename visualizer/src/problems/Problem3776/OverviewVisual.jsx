// Overview visual for Problem 3776: people sit on a circle; each deficit is filled from the nearest surplus, paying one move per unit of distance.
const GOAL = 'Fill each deficit from the nearest surplus around the circle, paying one move per unit of distance'

const VALS = [2, 0, 3, 1]

export default function OverviewVisual() {
  const cx = 220
  const cy = 80
  const r = 52
  return (
    <div className="ov3776" role="img" aria-label={GOAL}>
      <style>{`
.ov3776{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3776 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3776 .ring{fill:none;stroke:var(--border);stroke-width:2}
.ov3776 .node{fill:var(--surface);stroke:var(--border)}
.ov3776 .sur{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3776 .move{stroke:var(--primary);stroke-width:2;stroke-dasharray:60;stroke-dashoffset:60;animation:ov3776-move 8s ease-in-out infinite}
@keyframes ov3776-move{0%,15%{stroke-dashoffset:60}45%,100%{stroke-dashoffset:0}}
.ov3776 .txt{font:600 12px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3776 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3776 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3776 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3776 *{animation:none!important}.ov3776 .move{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 170" aria-hidden="true">
        <text className="lbl" x="220" y="14">Seats on a ring: the empty seat takes one from its nearest neighbour</text>
        <circle className="ring" cx={cx} cy={cy + 10} r={r} />
        {VALS.map((v, i) => {
          const a = (i / VALS.length) * Math.PI * 2 - Math.PI / 2
          const x = cx + Math.cos(a) * r
          const y = cy + 10 + Math.sin(a) * r
          return (
            <g key={i}>
              <circle className={v >= 2 ? 'sur' : 'node'} cx={x} cy={y} r="16" />
              <text className="txt" x={x} y={y}>{v}</text>
            </g>
          )
        })}
        <path className="move" d="M220,20 Q260,40 268,58" />
        <text className="lbl" x="220" y="164">Seat with 0 takes one from the neighbour with 2 or 3, one move each</text>
      </svg>
      <div className="cap">Each empty seat pulls from the closest surplus seat; the cost is the distance walked.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
