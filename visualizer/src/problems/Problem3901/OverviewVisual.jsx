const CSS = `
.ov3901{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3901 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3901-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3901-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3901-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3901-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3901-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3901-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3901-s{opacity:0;animation:ov3901-w 16s infinite}
.ov3901-c0{animation-delay:0s}
.ov3901-c1{animation-delay:4s}
.ov3901-c2{animation-delay:8s}
.ov3901-c3{animation-delay:12s}
@keyframes ov3901-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3901 *{animation:none!important}.ov3901-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3901" aria-label="A table of smallest subset sizes per gcd, updated as each query changes one value">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[['gcd 1', '3'], ['gcd 2', '2'], ['gcd 3', '-']].map(([g, n], i) => (
          <g key={g}>
            <rect className="ov3901-b" x={30 + i * 96} y={30} width={84} height={44} rx={8} />
            <text className="ov3901-t" x={72 + i * 96} y={46}>{g}</text>
            <text className="ov3901-d" x={72 + i * 96} y={62}>{'size ' + n}</text>
          </g>
        ))}
        <rect className="ov3901-hi ov3901-s ov3901-c1" x={126} y={30} width={84} height={44} rx={8} />
        <text className="ov3901-d ov3901-s ov3901-c1" x={160} y={98}>query sets one value; the table updates</text>
        <text className="ov3901-d ov3901-s ov3901-c2" x={160} y={120}>a size below n for gcd p means a good subsequence</text>
        <text className="ov3901-cap ov3901-s ov3901-c0" x={160} y={150}>Each query changes one value in the array</text>
        <text className="ov3901-cap ov3901-s ov3901-c1" x={160} y={150}>Add that value to the table of smallest sizes</text>
        <text className="ov3901-cap ov3901-s ov3901-c2" x={160} y={150}>Check whether gcd p fits in fewer than n elements</text>
        <text className="ov3901-cap ov3901-s ov3901-c3 ov3901-e" x={160} y={150}>Goal: count the queries with a good subsequence</text>
      </svg>
      <figcaption>Keep the smallest subset size for each gcd among multiples of p, then check whether gcd p fits in fewer than n elements.</figcaption>
    </figure>
  )
}
