const CSS = `
.ov3886{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3886 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3886-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3886-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3886-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3886-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3886-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3886-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3886-s{opacity:0;animation:ov3886-w 16s infinite}
.ov3886-c0{animation-delay:0s}
.ov3886-c1{animation-delay:4s}
.ov3886-c2{animation-delay:8s}
.ov3886-c3{animation-delay:12s}
@keyframes ov3886-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3886 *{animation:none!important}.ov3886-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const arr = [4, 1, 3, 2]
  return (
    <figure className="ov3886" aria-label="An array cut into equal blocks for a divisor k, with each block rotated to match its sorted slice">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 170" role="img" aria-hidden="true">
        {arr.map((v, i) => (
          <g key={i}>
            <rect className="ov3886-b" x={40 + i * 64} y={40} width={50} height={38} rx={6} />
            <text className="ov3886-t" x={65 + i * 64} y={59}>{v}</text>
          </g>
        ))}
        <rect className="ov3886-hi ov3886-s ov3886-c0" x={34} y={34} width={120} height={50} rx={9} />
        <rect className="ov3886-hi ov3886-s ov3886-c1" x={162} y={34} width={120} height={50} rx={9} />
        <text className="ov3886-cap ov3886-s ov3886-c0" x={160} y={110}>k = 2: two blocks of size 2</text>
        <text className="ov3886-cap ov3886-s ov3886-c1" x={160} y={110}>Block [4, 1] rotates to [1, 4], matching its sorted slice</text>
        <text className="ov3886-cap ov3886-s ov3886-c2" x={160} y={110}>Each block can rotate; sum k if all blocks fit</text>
        <text className="ov3886-cap ov3886-s ov3886-c3 ov3886-e" x={160} y={110}>Goal: total of the divisors k that can finish sorted</text>
        <text className="ov3886-d" x={160} y={150}>Blocks are cut in order; rotation stays inside one block</text>
      </svg>
      <figcaption>Split an array into equal blocks for each divisor k of its length, rotate each block freely, and add up the divisors that can finish sorted.</figcaption>
    </figure>
  )
}
