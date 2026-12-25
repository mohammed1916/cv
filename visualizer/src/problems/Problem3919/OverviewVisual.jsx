const CSS = `
.ov3919{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3919 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3919-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3919-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3919-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3919-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3919-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3919-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3919-s{opacity:0;animation:ov3919-w 16s infinite}
.ov3919-c0{animation-delay:0s}
.ov3919-c1{animation-delay:4s}
.ov3919-c2{animation-delay:8s}
.ov3919-c3{animation-delay:12s}
@keyframes ov3919-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3919 *{animation:none!important}.ov3919-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const pos = [[40, 90], [110, 50], [190, 110], [260, 50]]
  return (
    <figure className="ov3919" aria-label="Indices as nodes: direct jumps cost the value gap, and the nearest-neighbour hop costs one">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <path className="ov3919-ln" d="M40 90 L 190 110 M110 50 L 260 50" />
        <path className="ov3919-ln" d="M40 90 L 110 50" strokeDasharray="4 3" />
        {pos.map(([x, y], i) => (
          <g key={i}>
            <circle className="ov3919-b" cx={x} cy={y} r={16} />
            <text className="ov3919-t" x={x} y={y}>{i}</text>
          </g>
        ))}
        <path className="ov3919-hi ov3919-s ov3919-c1" d="M40 90 L 190 110" fill="none" strokeWidth={3} />
        <text className="ov3919-d ov3919-s ov3919-c1" x={110} y={120}>direct jump costs the value gap</text>
        <path className="ov3919-hi ov3919-s ov3919-c2" d="M110 50 L 260 50" fill="none" strokeWidth={3} />
        <text className="ov3919-d ov3919-s ov3919-c2" x={190} y={34}>neighbour hop costs 1</text>
        <text className="ov3919-cap ov3919-s ov3919-c0" x={160} y={166}>Each index links to its nearest value neighbour</text>
        <text className="ov3919-cap ov3919-s ov3919-c1" x={160} y={166}>Search from the start: compare direct jumps</text>
        <text className="ov3919-cap ov3919-s ov3919-c2" x={160} y={166}>Neighbour hops are one unit each</text>
        <text className="ov3919-cap ov3919-s ov3919-c3 ov3919-e" x={160} y={166}>Goal: cheapest route to the target index</text>
      </svg>
      <figcaption>Each index has one nearest neighbour by value. A cheapest-route search mixes direct value-gap jumps with one-cost neighbour hops.</figcaption>
    </figure>
  )
}
