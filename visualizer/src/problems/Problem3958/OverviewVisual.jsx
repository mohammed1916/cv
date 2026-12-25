const CSS = `
.ov3958{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3958 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3958-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3958-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3958-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3958-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3958-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3958-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3958-s{opacity:0;animation:ov3958-w 16s infinite}
.ov3958-c0{animation-delay:0s}
.ov3958-c1{animation-delay:4s}
.ov3958-c2{animation-delay:8s}
.ov3958-c3{animation-delay:12s}
@keyframes ov3958-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3958 *{animation:none!important}.ov3958-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3958" aria-label="A total broken into two positive parts, each split paying the product of its parts">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3958-b" x={40} y={40} width={240} height={30} rx={6} />
        <text className="ov3958-t" x={160} y={56}>total 6</text>
        <line className="ov3958-hi ov3958-s ov3958-c1" x1={120} y1={36} x2={120} y2={74} strokeWidth={3} />
        <text className="ov3958-d ov3958-s ov3958-c1" x={120} y={92}>split 2 and 4: cost 8</text>
        <line className="ov3958-hi ov3958-s ov3958-c2" x1={80} y1={36} x2={80} y2={74} strokeWidth={3} />
        <text className="ov3958-d ov3958-s ov3958-c2" x={80} y={112}>split 1 and 5: cost 5, cheaper</text>
        <text className="ov3958-cap ov3958-s ov3958-c0" x={160} y={150}>Break the total into two positive parts</text>
        <text className="ov3958-cap ov3958-s ov3958-c1" x={160} y={150}>Each split pays the product of the two parts</text>
        <text className="ov3958-cap ov3958-s ov3958-c2" x={160} y={150}>Keep the cheapest way to reach all ones</text>
        <text className="ov3958-cap ov3958-s ov3958-c3 ov3958-e" x={160} y={172}>Goal: lowest total cost to reach all ones</text>
      </svg>
      <figcaption>Break a total into two positive parts, paying the product of the parts, and keep the cheapest way to reach all ones.</figcaption>
    </figure>
  )
}
