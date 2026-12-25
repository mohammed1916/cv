const CSS = `
.ov3906{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3906 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3906-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3906-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3906-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3906-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3906-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3906-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3906-s{opacity:0;animation:ov3906-w 16s infinite}
.ov3906-c0{animation-delay:0s}
.ov3906-c1{animation-delay:4s}
.ov3906-c2{animation-delay:8s}
.ov3906-c3{animation-delay:12s}
@keyframes ov3906-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3906 *{animation:none!important}.ov3906-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const g = [['1', '4', '2', '9'], ['7', '3', '5', '6'], ['8', '0', '2', '4'], ['9', '6', '1', '3']]
  return (
    <figure className="ov3906" aria-label="A four by four digit grid with a fixed route read in order, checking whether the digits never decrease">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 190" role="img" aria-hidden="true">
        {g.map((row, r) => row.map((v, c) => (
          <g key={r + '-' + c}>
            <rect className="ov3906-b" x={56 + c * 42} y={10 + r * 36} width={36} height={30} rx={5} />
            <text className="ov3906-t" x={74 + c * 42} y={25 + r * 36}>{v}</text>
          </g>
        )))}
        <path className="ov3906-hi ov3906-s ov3906-c0" d="M74 25 L116 25 L116 61" fill="none" strokeWidth={2.5} />
        <path className="ov3906-hi ov3906-s ov3906-c1" d="M116 61 L158 61 L158 97" fill="none" strokeWidth={2.5} />
        <path className="ov3906-hi ov3906-s ov3906-c2" d="M158 97 L200 97 L200 133" fill="none" strokeWidth={2.5} />
        <text className="ov3906-cap ov3906-s ov3906-c0" x={160} y={172}>Route reads digits 1, 4, 3 ... in a fixed order</text>
        <text className="ov3906-cap ov3906-s ov3906-c1" x={160} y={172}>A route digit smaller than the one before breaks it</text>
        <text className="ov3906-cap ov3906-s ov3906-c2" x={160} y={172}>Count numbers where every route digit is non-decreasing</text>
        <text className="ov3906-cap ov3906-s ov3906-c3 ov3906-e" x={160} y={172}>Goal: count the valid numbers in the range</text>
      </svg>
      <figcaption>Place a 16-digit number on a 4 by 4 grid and read the digits along a fixed route; count the numbers in a range whose route digits never decrease.</figcaption>
    </figure>
  )
}
