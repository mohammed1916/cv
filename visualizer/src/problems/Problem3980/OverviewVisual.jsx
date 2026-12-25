const CSS = `
.ov3980{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3980 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3980-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3980-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3980-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3980-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3980-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3980-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3980-s{opacity:0;animation:ov3980-w 16s infinite}
.ov3980-c0{animation-delay:0s}
.ov3980-c1{animation-delay:4s}
.ov3980-c2{animation-delay:8s}
.ov3980-c3{animation-delay:12s}
@keyframes ov3980-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3980 *{animation:none!important}.ov3980-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3980" aria-label="Binary string s1 turned into s2 by setting a single 0 to 1 or clearing two adjacent 1s">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {'1100'.split('').map((ch, i) => (
          <g key={i}>
            <rect className="ov3980-b" x={34 + i * 46} y={30} width={36} height={34} rx={6} />
            <text className="ov3980-t" x={52 + i * 46} y={47}>{ch}</text>
          </g>
        ))}
        <rect className="ov3980-hi ov3980-s ov3980-c1" x={30} y={26} width={88} height={42} rx={8} />
        <text className="ov3980-d ov3980-s ov3980-c1" x={74} y={84}>clear two adjacent 1s: one op</text>
        {'0011'.split('').map((ch, i) => (
          <text key={i} className="ov3980-t ov3980-s ov3980-c2" x={52 + i * 46} y={118}>{ch}</text>
        ))}
        <text className="ov3980-d ov3980-s ov3980-c2" x={160} y={138}>target s2 after the operations</text>
        <text className="ov3980-cap ov3980-s ov3980-c0" x={160} y={166}>Read the string s1 and the target s2</text>
        <text className="ov3980-cap ov3980-s ov3980-c1" x={160} y={166}>Choose the cheapest operation at each mismatch</text>
        <text className="ov3980-cap ov3980-s ov3980-c2" x={160} y={166}>Stop when s2 is reached, or report -1</text>
        <text className="ov3980-cap ov3980-s ov3980-c3 ov3980-e" x={160} y={178}>Goal: fewest operations, or -1 if impossible</text>
      </svg>
      <figcaption>Turn binary string s1 into s2 with the fewest operations, where one operation either sets a single 0 to 1 or clears two adjacent 1s to 0s. Return that count, or -1 when s2 cannot be reached.</figcaption>
    </figure>
  )
}
