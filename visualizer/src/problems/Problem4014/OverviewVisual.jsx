const CSS = `
.ov4014{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4014 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4014-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4014-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4014-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4014-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4014-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4014-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4014-s{opacity:0;animation:ov4014-w 16s infinite}
.ov4014-c0{animation-delay:0s}
.ov4014-c1{animation-delay:4s}
.ov4014-c2{animation-delay:8s}
.ov4014-c3{animation-delay:12s}
@keyframes ov4014-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4014 *{animation:none!important}.ov4014-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const price = [9, 4, 6]
  const disc = [3, 1, 2]
  return (
    <figure className="ov4014" aria-label="Largest discounts paired with largest prices, since each saving is a price times a discount">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {price.map((x, i) => (
          <g key={i}>
            <rect className="ov4014-b" x={34} y={30 + i * 44} width={80} height={34} rx={6} />
            <text className="ov4014-t" x={74} y={47 + i * 44}>{'price ' + x}</text>
            <rect className="ov4014-b" x={200} y={30 + i * 44} width={80} height={34} rx={6} />
            <text className="ov4014-t" x={240} y={47 + i * 44}>{'disc ' + disc[i]}</text>
          </g>
        ))}
        <path className="ov4014-hi ov4014-s ov4014-c1" d="M114 47 L 200 47" strokeWidth={2} fill="none" />
        <path className="ov4014-hi ov4014-s ov4014-c2" d="M114 91 L 200 135" strokeWidth={2} fill="none" />
        <text className="ov4014-d ov4014-s ov4014-c2" x={160} y={160}>largest price with largest discount</text>
        <text className="ov4014-cap ov4014-s ov4014-c0" x={160} y={172}>Prices and discounts listed</text>
        <text className="ov4014-cap ov4014-s ov4014-c1" x={160} y={172}>Pair largest with largest</text>
        <text className="ov4014-cap ov4014-s ov4014-c3 ov4014-e" x={160} y={172}>Goal: minimum total price</text>
      </svg>
      <figcaption>Pair the largest discounts with the largest prices, because every saving is a product of a price and a discount.</figcaption>
    </figure>
  )
}
