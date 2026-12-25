const CSS = `
.ov4047{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4047 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4047-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4047-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4047-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4047-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4047-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4047-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4047-s{opacity:0;animation:ov4047-w 16s infinite}
.ov4047-c0{animation-delay:0s}
.ov4047-c1{animation-delay:4s}
.ov4047-c2{animation-delay:8s}
.ov4047-c3{animation-delay:12s}
@keyframes ov4047-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4047 *{animation:none!important}.ov4047-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4047" aria-label="One value replaced by its XOR with another value, searching level by level until the total XOR is zero">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[5, 3, 6].map((x, i) => (
          <g key={i}>
            <rect className="ov4047-b" x={40 + i * 66} y={40} width={50} height={34} rx={6} />
            <text className="ov4047-t" x={65 + i * 66} y={57}>{x}</text>
          </g>
        ))}
        <path className="ov4047-hi ov4047-s ov4047-c1" d="M65 78 Q 130 110 196 78" fill="none" strokeWidth={2} />
        <text className="ov4047-d ov4047-s ov4047-c1" x={130} y={112}>replace 5 by 5 XOR 3 = 6</text>
        <text className="ov4047-d ov4047-s ov4047-c2" x={160} y={136}>total XOR now 0: done in one level</text>
        <text className="ov4047-cap ov4047-s ov4047-c0" x={160} y={162}>Compute the total XOR of the array</text>
        <text className="ov4047-cap ov4047-s ov4047-c1" x={160} y={162}>Try one replacement at each level</text>
        <text className="ov4047-cap ov4047-s ov4047-c3 ov4047-e" x={160} y={176}>Goal: fewest operations for XOR zero</text>
      </svg>
      <figcaption>Replace one value by its XOR with a different value and search level by level until the total XOR is zero.</figcaption>
    </figure>
  )
}
