const CSS = `
.ov3961{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3961 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3961-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3961-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3961-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3961-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3961-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3961-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3961-s{opacity:0;animation:ov3961-w 16s infinite}
.ov3961-c0{animation-delay:0s}
.ov3961-c1{animation-delay:4s}
.ov3961-c2{animation-delay:8s}
.ov3961-c3{animation-delay:12s}
@keyframes ov3961-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3961 *{animation:none!important}.ov3961-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const dev = [[3, 'rating 3'], [5, 'rating 5'], [2, 'rating 2']]
  return (
    <figure className="ov3961" aria-label="Devices rated by their smallest capacity, with one unit handed between devices to raise the total rating">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {dev.map(([h, lab], i) => (
          <g key={i}>
            <rect className="ov3961-b" x={40 + i * 90} y={130 - h * 16} width={56} height={h * 16} />
            <text className="ov3961-d" x={68 + i * 90} y={146}>{lab}</text>
          </g>
        ))}
        <path className="ov3961-hi ov3961-s ov3961-c1" d="M96 70 Q 130 40 158 70" fill="none" strokeWidth={2.5} />
        <text className="ov3961-d ov3961-s ov3961-c1" x={130} y={34}>hand one unit to a device</text>
        <text className="ov3961-cap ov3961-s ov3961-c0" x={160} y={172}>Each device is rated by its smallest capacity</text>
        <text className="ov3961-cap ov3961-s ov3961-c1" x={160} y={172}>Move one unit so a rating can rise</text>
        <text className="ov3961-cap ov3961-s ov3961-c2" x={160} y={172}>Each pair of devices trades at most once</text>
        <text className="ov3961-cap ov3961-s ov3961-c3 ov3961-e" x={160} y={172}>Goal: the largest sum of ratings</text>
      </svg>
      <figcaption>Each device holds the same number of units and is rated by its smallest capacity, or 0 when empty. Each device may hand one unit to another device at most once; return the largest possible sum of ratings.</figcaption>
    </figure>
  )
}
