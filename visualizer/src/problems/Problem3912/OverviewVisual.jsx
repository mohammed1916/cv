const CSS = `
.ov3912{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3912 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3912-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3912-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3912-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3912-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3912-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3912-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3912-s{opacity:0;animation:ov3912-w 16s infinite}
.ov3912-c0{animation-delay:0s}
.ov3912-c1{animation-delay:4s}
.ov3912-c2{animation-delay:8s}
.ov3912-c3{animation-delay:12s}
@keyframes ov3912-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3912 *{animation:none!important}.ov3912-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [3, 8, 2, 9, 4]
  return (
    <figure className="ov3912" aria-label="Each element compared with the biggest value to its left and to its right; one that beats either side is kept">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3912-b" x={34 + i * 56} y={60 - x * 3} width={40} height={130 - (60 - x * 3)} />
            <text className="ov3912-t" x={54 + i * 56} y={150}>{x}</text>
          </g>
        ))}
        <rect className="ov3912-hi ov3912-s ov3912-c1" x={34 + 1 * 56} y={60 - 24} width={40} height={130 - 36} />
        <rect className="ov3912-hi ov3912-s ov3912-c2" x={34 + 3 * 56} y={60 - 27} width={40} height={130 - 33} />
        <text className="ov3912-d ov3912-s ov3912-c1" x={90} y={170}>8 beats the left side, so it stays</text>
        <text className="ov3912-cap ov3912-s ov3912-c0" x={160} y={24}>Compare each value with its left and right maxima</text>
        <text className="ov3912-cap ov3912-s ov3912-c2" x={160} y={24}>9 beats everything on both sides: kept</text>
        <text className="ov3912-cap ov3912-s ov3912-c3 ov3912-e" x={160} y={24}>Goal: valid elements in their original order</text>
      </svg>
      <figcaption>Compare exclusive left and right maxima to keep valid elements in their original order.</figcaption>
    </figure>
  )
}
