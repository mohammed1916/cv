const CSS = `
.ov4037{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4037 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4037-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4037-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4037-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4037-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4037-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4037-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4037-s{opacity:0;animation:ov4037-w 16s infinite}
.ov4037-c0{animation-delay:0s}
.ov4037-c1{animation-delay:4s}
.ov4037-c2{animation-delay:8s}
.ov4037-c3{animation-delay:12s}
@keyframes ov4037-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4037 *{animation:none!important}.ov4037-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4037" aria-label="Removing each element in turn, then counting cut points where the left and right gcds match">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[8, 12, 4].map((x, i) => (
          <g key={i}>
            <rect className="ov4037-b" x={40 + i * 60} y={40} width={44} height={34} rx={6} />
            <text className="ov4037-t" x={62 + i * 60} y={57}>{x}</text>
          </g>
        ))}
        <rect className="ov4037-hi ov4037-s ov4037-c1" x={36} y={36} width={52} height={42} rx={8} />
        <text className="ov4037-d ov4037-s ov4037-c1" x={62} y={96}>left gcd 8 vs right gcd 4: no</text>
        <text className="ov4037-d ov4037-s ov4037-c2" x={160} y={120}>cut points checked after each removal</text>
        <text className="ov4037-cap ov4037-s ov4037-c0" x={160} y={160}>Remove each element in turn</text>
        <text className="ov4037-cap ov4037-s ov4037-c1" x={160} y={160}>Compare the gcd of the left part and the right</text>
        <text className="ov4037-cap ov4037-s ov4037-c2" x={160} y={160}>Count matches for the best removal</text>
        <text className="ov4037-cap ov4037-s ov4037-c3 ov4037-e" x={160} y={176}>Goal: best split count over all removals</text>
      </svg>
      <figcaption>Try removing each element in turn, then count the cut points where the gcd of the left part equals the gcd of the right part.</figcaption>
    </figure>
  )
}
