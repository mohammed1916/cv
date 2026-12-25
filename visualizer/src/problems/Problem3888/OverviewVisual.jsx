const CSS = `
.ov3888{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3888 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3888-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3888-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3888-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3888-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3888-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3888-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3888-s{opacity:0;animation:ov3888-w 16s infinite}
.ov3888-c0{animation-delay:0s}
.ov3888-c1{animation-delay:4s}
.ov3888-c2{animation-delay:8s}
.ov3888-c3{animation-delay:12s}
@keyframes ov3888-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3888 *{animation:none!important}.ov3888-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const g = [[1, 2, 2], [1, 1, 2], [0, 1, 1]]
  return (
    <figure className="ov3888" aria-label="A grid where a 2 by 2 square is stacked on the first cell that still needs an increment">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {g.map((row, r) => row.map((v, c) => (
          <g key={r + '-' + c}>
            <rect className="ov3888-b" x={60 + c * 52} y={14 + r * 40} width={44} height={34} rx={5} />
            <text className="ov3888-t" x={82 + c * 52} y={31 + r * 40}>{v}</text>
          </g>
        )))}
        <rect className="ov3888-hi ov3888-s ov3888-c1" x={56} y={10} width={100} height={42} rx={6} />
        <rect className="ov3888-hi ov3888-s ov3888-c2" x={160} y={90} width={100} height={42} rx={6} />
        <text className="ov3888-d ov3888-s ov3888-c1" x={210} y={62}>+1 to a 2 by 2 square</text>
        <text className="ov3888-d ov3888-s ov3888-c2" x={210} y={140}>next forced square</text>
        <text className="ov3888-cap ov3888-s ov3888-c0" x={160} y={170}>Pick a target above the largest value</text>
        <text className="ov3888-cap ov3888-s ov3888-c1" x={160} y={170}>Top-left cell still needs an increment: stack a square</text>
        <text className="ov3888-cap ov3888-s ov3888-c2" x={160} y={170}>Place each forced square at the first cell still short</text>
        <text className="ov3888-cap ov3888-s ov3888-c3 ov3888-e" x={160} y={170}>Goal: the fewest square operations to equalize the grid</text>
      </svg>
      <figcaption>Raise every cell to a common target by stacking k by k square increments, placing each forced square at the first cell that still needs it.</figcaption>
    </figure>
  )
}
