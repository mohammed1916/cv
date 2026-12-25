const CSS = `
.ov3966{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3966 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3966-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3966-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3966-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3966-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3966-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3966-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3966-s{opacity:0;animation:ov3966-w 16s infinite}
.ov3966-c0{animation-delay:0s}
.ov3966-c1{animation-delay:4s}
.ov3966-c2{animation-delay:8s}
.ov3966-c3{animation-delay:12s}
@keyframes ov3966-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3966 *{animation:none!important}.ov3966-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const d = ['1', '4', '2']
  return (
    <figure className="ov3966" aria-label="A digit-by-digit walk up to a bound that remembers the previous digit, subtracting the counts for the lower bound">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {d.map((x, i) => (
          <g key={i}>
            <rect className="ov3966-b" x={100 + i * 40} y={30} width={34} height={34} rx={6} />
            <text className="ov3966-t" x={117 + i * 40} y={47}>{x}</text>
          </g>
        ))}
        <rect className="ov3966-hi ov3966-s ov3966-c1" x={96} y={26} width={42} height={42} rx={8} />
        <text className="ov3966-d ov3966-s ov3966-c1" x={160} y={92}>remember the previous digit</text>
        <text className="ov3966-d ov3966-s ov3966-c2" x={160} y={110}>count(r) minus count(l - 1)</text>
        <text className="ov3966-cap ov3966-s ov3966-c0" x={160} y={146}>Walk the digits of the bound</text>
        <text className="ov3966-cap ov3966-s ov3966-c1" x={160} y={146}>Track the previous digit at each position</text>
        <text className="ov3966-cap ov3966-s ov3966-c2" x={160} y={146}>Subtract the count for the lower bound</text>
        <text className="ov3966-cap ov3966-s ov3966-c3 ov3966-e" x={160} y={170}>Goal: count of good integers in the range</text>
      </svg>
      <figcaption>Count integers up to a bound with a digit DP that remembers the previous digit, then subtract the counts for l - 1 and r.</figcaption>
    </figure>
  )
}
