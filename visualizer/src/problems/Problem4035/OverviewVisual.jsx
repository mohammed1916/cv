const CSS = `
.ov4035{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4035 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4035-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4035-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4035-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4035-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4035-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4035-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4035-s{opacity:0;animation:ov4035-w 16s infinite}
.ov4035-c0{animation-delay:0s}
.ov4035-c1{animation-delay:4s}
.ov4035-c2{animation-delay:8s}
.ov4035-c3{animation-delay:12s}
@keyframes ov4035-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4035 *{animation:none!important}.ov4035-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [6, 4, 9]
  return (
    <figure className="ov4035" aria-label="Dropping each element once, then counting split points whose two sides share the same gcd">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov4035-b" x={30 + i * 56} y={44} width={44} height={34} rx={6} />
            <text className="ov4035-t" x={52 + i * 56} y={61}>{x}</text>
          </g>
        ))}
        <rect className="ov4035-hi ov4035-s ov4035-c1" x={28} y={40} width={112} height={42} rx={8} />
        <text className="ov4035-d ov4035-s ov4035-c1" x={84} y={100}>split after 6: sides 6 and 4 gcd 2 and 9 gcd 9</text>
        <text className="ov4035-d ov4035-s ov4035-c2" x={160} y={120}>each removal candidate is checked the same way</text>
        <text className="ov4035-cap ov4035-s ov4035-c0" x={160} y={160}>Remove one element, or none</text>
        <text className="ov4035-cap ov4035-s ov4035-c1" x={160} y={160}>Count cut points with equal side gcds</text>
        <text className="ov4035-cap ov4035-s ov4035-c2" x={160} y={160}>Keep the best count over removals</text>
        <text className="ov4035-cap ov4035-s ov4035-c3 ov4035-e" x={160} y={176}>Goal: maximum valid split count</text>
      </svg>
      <figcaption>Try dropping each element once, or none; for each remaining array count the splits whose two sides share the same gcd.</figcaption>
    </figure>
  )
}
