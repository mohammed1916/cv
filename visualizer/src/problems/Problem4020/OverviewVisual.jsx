const CSS = `
.ov4020{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4020 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4020-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4020-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4020-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4020-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4020-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4020-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4020-s{opacity:0;animation:ov4020-w 16s infinite}
.ov4020-c0{animation-delay:0s}
.ov4020-c1{animation-delay:4s}
.ov4020-c2{animation-delay:8s}
.ov4020-c3{animation-delay:12s}
@keyframes ov4020-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4020 *{animation:none!important}.ov4020-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const floors = [0, 3, 1, 4]
  return (
    <figure className="ov4020" aria-label="An elevator visits requests in order, adding the floors it crosses on each move">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <line className="ov4020-ln" x1={60} y1={24} x2={60} y2={150} />
        {floors.map((f, i) => (
          <g key={i}>
            <circle className="ov4020-b" cx={60} cy={150 - f * 30} r={9} />
            <text className="ov4020-d" x={84} y={154 - f * 30}>{'floor ' + f}</text>
          </g>
        ))}
        <path className="ov4020-hi ov4020-s ov4020-c1" d="M60 150 L 60 60" strokeWidth={3} fill="none" />
        <text className="ov4020-d ov4020-s ov4020-c1" x={200} y={100}>0 to 3: crosses 3 floors</text>
        <path className="ov4020-hi ov4020-s ov4020-c2" d="M60 60 L 60 120" strokeWidth={3} fill="none" />
        <text className="ov4020-d ov4020-s ov4020-c2" x={200} y={130}>3 to 1: crosses 2 floors</text>
        <text className="ov4020-cap ov4020-s ov4020-c0" x={160} y={172}>Start on floor 0</text>
        <text className="ov4020-cap ov4020-s ov4020-c1" x={160} y={172}>Add the floors crossed to each request</text>
        <text className="ov4020-cap ov4020-s ov4020-c2" x={160} y={172}>The distances add up over all requests</text>
        <text className="ov4020-cap ov4020-s ov4020-c3 ov4020-e" x={160} y={172}>Goal: total floors crossed</text>
      </svg>
      <figcaption>Add up the floors the elevator crosses while serving each request in order.</figcaption>
    </figure>
  )
}
