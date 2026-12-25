const CSS = `
.ov3928{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3928 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3928-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3928-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3928-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3928-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3928-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3928-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3928-s{opacity:0;animation:ov3928-w 16s infinite}
.ov3928-c0{animation-delay:0s}
.ov3928-c1{animation-delay:4s}
.ov3928-c2{animation-delay:8s}
.ov3928-c3{animation-delay:12s}
@keyframes ov3928-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3928 *{animation:none!important}.ov3928-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3928" aria-label="For each start shop, an empty trip out and a loaded trip back to a purchase shop are priced and the cheapest total kept">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <circle className="ov3928-b" cx={50} cy={90} r={20} /><text className="ov3928-t" x={50} y={90}>S</text>
        <circle className="ov3928-b" cx={160} cy={40} r={20} /><text className="ov3928-t" x={160} y={40}>A</text>
        <circle className="ov3928-b" cx={270} cy={90} r={20} /><text className="ov3928-t" x={270} y={90}>B</text>
        <path className="ov3928-ln" d="M70 84 L140 48 M180 40 L250 84 M250 100 L70 100" />
        <path className="ov3928-hi ov3928-s ov3928-c1" d="M70 84 L140 48 M180 40 L250 84" fill="none" strokeWidth={3} />
        <path className="ov3928-hi ov3928-s ov3928-c2" d="M250 100 L70 100" fill="none" strokeWidth={3} />
        <text className="ov3928-d ov3928-s ov3928-c2" x={160} y={122}>loaded trip back to the start</text>
        <text className="ov3928-cap ov3928-s ov3928-c0" x={160} y={160}>Start at shop S: an empty trip out to a purchase shop</text>
        <text className="ov3928-cap ov3928-s ov3928-c1" x={160} y={160}>Price the outbound leg through a neighbour</text>
        <text className="ov3928-cap ov3928-s ov3928-c2" x={160} y={160}>Add the cheapest loaded trip back</text>
        <text className="ov3928-cap ov3928-s ov3928-c3 ov3928-e" x={160} y={160}>Goal: the lowest total across all start shops</text>
      </svg>
      <figcaption>For each start shop, add the cheapest empty trip out and the cheapest loaded trip back to a purchase shop, then keep the lowest total.</figcaption>
    </figure>
  )
}
