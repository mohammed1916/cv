const CSS = `
.ov4004{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4004 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4004-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4004-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4004-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4004-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4004-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4004-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4004-s{opacity:0;animation:ov4004-w 16s infinite}
.ov4004-c0{animation-delay:0s}
.ov4004-c1{animation-delay:4s}
.ov4004-c2{animation-delay:8s}
.ov4004-c3{animation-delay:12s}
@keyframes ov4004-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4004 *{animation:none!important}.ov4004-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const bal = [2, -1, 0, -2, 1]
  return (
    <figure className="ov4004" aria-label="People in a circle with integer balances; each move hands one unit to a neighbour until nobody is negative">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <circle cx={160} cy={90} r={62} fill="none" stroke="var(--border)" strokeWidth={1.5} />
        {bal.map((x, i) => {
          const a = (i / bal.length) * Math.PI * 2 - Math.PI / 2
          return (
            <g key={i}>
              <circle className={x < 0 ? 'ov4004-hi' : 'ov4004-b'} cx={160 + Math.cos(a) * 62} cy={90 + Math.sin(a) * 62} r={16} />
              <text className="ov4004-t" x={160 + Math.cos(a) * 62} y={90 + Math.sin(a) * 62}>{x}</text>
            </g>
          )
        })}
        <text className="ov4004-d ov4004-s ov4004-c1" x={160} y={90}>one unit moves to a neighbour</text>
        <text className="ov4004-cap ov4004-s ov4004-c0" x={160} y={172}>Negative balances must be filled</text>
        <text className="ov4004-cap ov4004-s ov4004-c1" x={160} y={172}>Hand exactly 1 unit to an adjacent person</text>
        <text className="ov4004-cap ov4004-s ov4004-c2" x={160} y={172}>Count the moves; -1 if impossible</text>
        <text className="ov4004-cap ov4004-s ov4004-c3 ov4004-e" x={160} y={178}>Goal: fewest moves, nobody negative</text>
      </svg>
      <figcaption>People stand in a circle with integer balances, and one move hands exactly 1 unit to an adjacent person. Find the fewest moves that leave nobody negative, or -1 when that cannot happen.</figcaption>
    </figure>
  )
}
