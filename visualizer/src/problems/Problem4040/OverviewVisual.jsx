const CSS = `
.ov4040{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4040 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4040-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4040-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4040-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4040-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4040-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4040-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4040-s{opacity:0;animation:ov4040-w 16s infinite}
.ov4040-c0{animation-delay:0s}
.ov4040-c1{animation-delay:4s}
.ov4040-c2{animation-delay:8s}
.ov4040-c3{animation-delay:12s}
@keyframes ov4040-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4040 *{animation:none!important}.ov4040-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4040" aria-label="Values doubled or halved at a cost, filling a sum table to find the cheapest subset that reaches the target">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[['4', 'x2 cost 1'], ['6', 'half cost 2']].map(([v, c], i) => (
          <g key={v}>
            <rect className="ov4040-b" x={40 + i * 130} y={30} width={100} height={40} rx={8} />
            <text className="ov4040-t" x={90 + i * 130} y={48}>{'value ' + v}</text>
            <text className="ov4040-d" x={90 + i * 130} y={62}>{c}</text>
          </g>
        ))}
        <rect className="ov4040-hi ov4040-s ov4040-c1" x={36} y={26} width={108} height={48} rx={9} />
        <text className="ov4040-d ov4040-s ov4040-c1" x={90} y={92}>sum table: cheapest way to each sum</text>
        <text className="ov4040-t ov4040-s ov4040-c2" x={160} y={122}>target reached at cost 3</text>
        <text className="ov4040-cap ov4040-s ov4040-c0" x={160} y={160}>Each value may be doubled or halved</text>
        <text className="ov4040-cap ov4040-s ov4040-c1" x={160} y={160}>Fill the subset-sum table with costs</text>
        <text className="ov4040-cap ov4040-s ov4040-c2" x={160} y={160}>Read the cheapest entry for the target</text>
        <text className="ov4040-cap ov4040-s ov4040-c3 ov4040-e" x={160} y={176}>Goal: minimum operations to reach the sum</text>
      </svg>
      <figcaption>Each value can be doubled and then halved, and each choice has a cost; a sum table finds the cheapest subset that reaches the target.</figcaption>
    </figure>
  )
}
