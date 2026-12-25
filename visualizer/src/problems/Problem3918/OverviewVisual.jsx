const CSS = `
.ov3918{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3918 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3918-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3918-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3918-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3918-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3918-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3918-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3918-s{opacity:0;animation:ov3918-w 16s infinite}
.ov3918-c0{animation-delay:0s}
.ov3918-c1{animation-delay:4s}
.ov3918-c2{animation-delay:8s}
.ov3918-c3{animation-delay:12s}
@keyframes ov3918-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3918 *{animation:none!important}.ov3918-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const xs = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21]
  const prime = (n) => n === 13 || n === 17 || n === 19
  return (
    <figure className="ov3918" aria-label="A number is reversed, then primes between the two numbers are added up on a number line">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <line className="ov3918-ln" x1={20} y1={70} x2={300} y2={70} />
        {xs.map((n, i) => (
          <g key={n}>
            <circle className="ov3918-b" cx={28 + i * 29} cy={70} r={11} />
            <text className="ov3918-d" x={28 + i * 29} y={70}>{n}</text>
          </g>
        ))}
        {xs.filter(prime).map((n) => (
          <circle key={'p' + n} className="ov3918-hi ov3918-s ov3918-c2" cx={28 + (n - 12) * 29} cy={70} r={11} />
        ))}
        <text className="ov3918-t ov3918-s ov3918-c1" x={160} y={36}>reverse of 12 is 21</text>
        <text className="ov3918-t ov3918-s ov3918-c2" x={160} y={110}>primes in range: 13, 17, 19</text>
        <text className="ov3918-cap ov3918-s ov3918-c0" x={160} y={150}>Reverse the digits of the number</text>
        <text className="ov3918-cap ov3918-s ov3918-c1" x={160} y={150}>Take the range between the number and its reverse</text>
        <text className="ov3918-cap ov3918-s ov3918-c2" x={160} y={150}>Keep only the primes in that range</text>
        <text className="ov3918-cap ov3918-s ov3918-c3 ov3918-e" x={160} y={150}>Goal: the sum of those primes</text>
      </svg>
      <figcaption>Reverse the digits, take the range between the two numbers, and add up the primes in it.</figcaption>
    </figure>
  )
}
