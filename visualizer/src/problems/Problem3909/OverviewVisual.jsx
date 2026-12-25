const CSS = `
.ov3909{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3909 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3909-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3909-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3909-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3909-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3909-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3909-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3909-s{opacity:0;animation:ov3909-w 16s infinite}
.ov3909-c0{animation-delay:0s}
.ov3909-c1{animation-delay:4s}
.ov3909-c2{animation-delay:8s}
.ov3909-c3{animation-delay:12s}
@keyframes ov3909-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3909 *{animation:none!important}.ov3909-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const h = [1, 3, 6, 4, 2]
  return (
    <figure className="ov3909" aria-label="A bitonic mountain of bars whose two side sums both include the shared peak">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {h.map((v, i) => (
          <g key={i}>
            <rect className="ov3909-b" x={40 + i * 54} y={130 - v * 14} width={42} height={v * 14} />
            <text className="ov3909-d" x={61 + i * 54} y={144}>{v}</text>
          </g>
        ))}
        <rect className="ov3909-hi ov3909-s ov3909-c1" x={148} y={130 - 6 * 14} width={42} height={6 * 14} />
        <rect className="ov3909-hi ov3909-s ov3909-c2" x={40} y={130 - 14} width={108} height={14} />
        <text className="ov3909-t ov3909-s ov3909-c2" x={160} y={60}>left sum 1+3+6 = 10</text>
        <text className="ov3909-t ov3909-s ov3909-c3" x={160} y={76}>right sum 6+4+2 = 12</text>
        <text className="ov3909-cap ov3909-s ov3909-c0" x={160} y={168}>Find the shared peak of the mountain</text>
        <text className="ov3909-cap ov3909-s ov3909-c1" x={160} y={168}>Peak 6 is counted in both sides</text>
        <text className="ov3909-cap ov3909-s ov3909-c2" x={160} y={168}>Sum the ascending side</text>
        <text className="ov3909-cap ov3909-s ov3909-c3 ov3909-e" x={160} y={168}>Goal: compare the two side sums</text>
      </svg>
      <figcaption>Locate the shared peak, accumulate both inclusive sides, and compare their sums.</figcaption>
    </figure>
  )
}
