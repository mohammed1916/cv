const CSS = `
.ov3968{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3968 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3968-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3968-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3968-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3968-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3968-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3968-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3968-s{opacity:0;animation:ov3968-w 16s infinite}
.ov3968-c0{animation-delay:0s}
.ov3968-c1{animation-delay:4s}
.ov3968-c2{animation-delay:8s}
.ov3968-c3{animation-delay:12s}
@keyframes ov3968-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3968 *{animation:none!important}.ov3968-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3968" aria-label="Fixed moves set a position; each wildcard is sent in the direction that increases the final Manhattan distance">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <line className="ov3968-ln" x1={30} y1={110} x2={290} y2={110} />
        <line className="ov3968-ln" x1={160} y1={30} x2={160} y2={150} />
        <circle className="ov3968-b" cx={160} cy={110} r={9} />
        <text className="ov3968-d" x={160} y={96}>origin</text>
        <path className="ov3968-hi ov3968-s ov3968-c1" d="M160 110 L 230 110" strokeWidth={3} fill="none" />
        <text className="ov3968-d ov3968-s ov3968-c1" x={200} y={100}>fixed: +3 east</text>
        <path className="ov3968-hi ov3968-s ov3968-c2" d="M230 110 L 230 50" strokeWidth={3} fill="none" />
        <text className="ov3968-d ov3968-s ov3968-c2" x={254} y={80}>wildcard: north</text>
        <text className="ov3968-cap ov3968-s ov3968-c0" x={160} y={170}>Fixed moves set the position first</text>
        <text className="ov3968-cap ov3968-s ov3968-c1" x={160} y={170}>Each wildcard is free to pick a direction</text>
        <text className="ov3968-cap ov3968-s ov3968-c2" x={160} y={170}>Send it the way that raises the distance</text>
        <text className="ov3968-cap ov3968-s ov3968-c3 ov3968-e" x={160} y={178}>Goal: the largest final Manhattan distance</text>
      </svg>
      <figcaption>Fixed moves set a position. Each wildcard can be any direction, so send every wildcard the way that increases the final distance from the origin.</figcaption>
    </figure>
  )
}
