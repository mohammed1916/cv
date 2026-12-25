const CSS = `
.ov3964{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3964 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3964-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3964-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3964-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3964-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3964-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3964-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3964-s{opacity:0;animation:ov3964-w 16s infinite}
.ov3964-c0{animation-delay:0s}
.ov3964-c1{animation-delay:4s}
.ov3964-c2{animation-delay:8s}
.ov3964-c3{animation-delay:12s}
@keyframes ov3964-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3964 *{animation:none!important}.ov3964-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3964" aria-label="The leftmost unlit point gets an extra bulb one step to its right, lighting it and the most ground beyond">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <line className="ov3964-ln" x1={20} y1={80} x2={300} y2={80} strokeWidth={4} />
        <circle className="ov3964-b" cx={70} cy={60} r={10} />
        <path className="ov3964-hi ov3964-s ov3964-c1" d="M40 80 L 100 80" strokeWidth={6} fill="none" />
        <text className="ov3964-d" x={70} y={100}>lit</text>
        <circle className="ov3964-hi ov3964-s ov3964-c2" cx={130} cy={60} r={10} />
        <path className="ov3964-hi ov3964-s ov3964-c2" d="M110 80 L 180 80" strokeWidth={6} fill="none" />
        <text className="ov3964-d ov3964-s ov3964-c2" x={150} y={100}>extra bulb one step right of the gap</text>
        <text className="ov3964-cap ov3964-s ov3964-c0" x={160} y={146}>Find the leftmost unlit position on the road</text>
        <text className="ov3964-cap ov3964-s ov3964-c1" x={160} y={146}>Its bulb lights the ground around it</text>
        <text className="ov3964-cap ov3964-s ov3964-c2" x={160} y={146}>Place the extra bulb one step to its right</text>
        <text className="ov3964-cap ov3964-s ov3964-c3 ov3964-e" x={160} y={170}>Goal: fewest bulbs that light the whole road</text>
      </svg>
      <figcaption>Find the leftmost unlit position and place an extra bulb one step to its right, which lights it and the most ground beyond.</figcaption>
    </figure>
  )
}
