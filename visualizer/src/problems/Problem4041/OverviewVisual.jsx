const CSS = `
.ov4041{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4041 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4041-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4041-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4041-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4041-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4041-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4041-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4041-s{opacity:0;animation:ov4041-w 16s infinite}
.ov4041-c0{animation-delay:0s}
.ov4041-c1{animation-delay:4s}
.ov4041-c2{animation-delay:8s}
.ov4041-c3{animation-delay:12s}
@keyframes ov4041-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4041 *{animation:none!important}.ov4041-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4041" aria-label="Elements considered one at a time, a subset-sum table keeping the cheapest way to reach each sum">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect className="ov4041-b" x={24 + i * 70} y={30} width={56} height={30} rx={6} />
            <text className="ov4041-t" x={52 + i * 70} y={46}>{'element ' + (i + 1)}</text>
          </g>
        ))}
        <rect className="ov4041-hi ov4041-s ov4041-c1" x={24} y={26} width={56} height={38} rx={7} />
        <rect className="ov4041-hi ov4041-s ov4041-c2" x={94} y={26} width={56} height={38} rx={7} />
        <text className="ov4041-d ov4041-s ov4041-c1" x={60} y={86}>one table entry per sum</text>
        <text className="ov4041-d ov4041-s ov4041-c2" x={160} y={104}>each element adds its double and half options</text>
        <text className="ov4041-cap ov4041-s ov4041-c0" x={160} y={150}>Start with the empty sum at cost 0</text>
        <text className="ov4041-cap ov4041-s ov4041-c1" x={160} y={150}>Add one element at a time</text>
        <text className="ov4041-cap ov4041-s ov4041-c2" x={160} y={150}>Keep the cheapest cost per reachable sum</text>
        <text className="ov4041-cap ov4041-s ov4041-c3 ov4041-e" x={160} y={172}>Goal: cheapest cost to reach the target sum</text>
      </svg>
      <figcaption>Each element may be doubled or halved at a cost; a subset-sum table keeps the cheapest way to reach every sum, element by element.</figcaption>
    </figure>
  )
}
