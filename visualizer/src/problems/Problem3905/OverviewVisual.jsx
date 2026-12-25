const CSS = `
.ov3905{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3905 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3905-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3905-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3905-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3905-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3905-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3905-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3905-s{opacity:0;animation:ov3905-w 16s infinite}
.ov3905-c0{animation-delay:0s}
.ov3905-c1{animation-delay:4s}
.ov3905-c2{animation-delay:8s}
.ov3905-c3{animation-delay:12s}
@keyframes ov3905-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3905 *{animation:none!important}.ov3905-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const cells = [['A', 'A', '.'], ['.', 'B', '.'], ['.', '.', '.']]
  return (
    <figure className="ov3905" aria-label="Two sources spread BFS waves at the same time, and the largest colour wins contested cells">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {cells.map((row, r) => row.map((ch, c) => (
          <g key={r + '-' + c}>
            <rect className="ov3905-b" x={80 + c * 50} y={14 + r * 46} width={44} height={40} rx={5} />
            <text className="ov3905-t" x={102 + c * 50} y={34 + r * 46}>{ch}</text>
          </g>
        )))}
        <rect className="ov3905-hi ov3905-s ov3905-c1" x={176} y={14} width={44} height={40} rx={5} />
        <rect className="ov3905-hi ov3905-s ov3905-c2" x={126} y={60} width={44} height={40} rx={5} />
        <text className="ov3905-d ov3905-s ov3905-c2" x={250} y={96}>B and A both claim this cell; A wins as the larger colour</text>
        <text className="ov3905-cap ov3905-s ov3905-c0" x={160} y={160}>Sources start coloured at time 0</text>
        <text className="ov3905-cap ov3905-s ov3905-c1" x={160} y={160}>Each time step, uncoloured neighbours receive colours</text>
        <text className="ov3905-cap ov3905-s ov3905-c2" x={160} y={160}>Contested cells take the maximum colour</text>
        <text className="ov3905-cap ov3905-s ov3905-c3 ov3905-e" x={160} y={160}>Goal: every cell's colour and arrival time</text>
      </svg>
      <figcaption>Spread simultaneous BFS waves, resolve competing colours by maximum, and inspect arrival times in the grid.</figcaption>
    </figure>
  )
}
