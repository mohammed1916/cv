const CSS = `
.ov3878{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3878 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3878-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3878-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3878-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3878-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3878-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3878-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3878-s{opacity:0;animation:ov3878-w 16s infinite}
.ov3878-c0{animation-delay:0s}
.ov3878-c1{animation-delay:4s}
.ov3878-c2{animation-delay:8s}
.ov3878-c3{animation-delay:12s}
@keyframes ov3878-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3878 *{animation:none!important}.ov3878-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3878" aria-label="Sliding window over 1 3 2 checking whether the OR of each subarray is one of its own values">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 170" role="img" aria-hidden="true">
        {[1, 3, 2].map((v, i) => (
          <g key={i}>
            <rect className="ov3878-b" x={60 + i * 70} y={30} width={56} height={40} rx={7} />
            <text className="ov3878-t" x={88 + i * 70} y={50}>{v}</text>
          </g>
        ))}
        <rect className="ov3878-hi ov3878-s ov3878-c0" x={52} y={24} width={72} height={52} rx={9} />
        <rect className="ov3878-hi ov3878-s ov3878-c1" x={52} y={24} width={142} height={52} rx={9} />
        <rect className="ov3878-hi ov3878-s ov3878-c2" x={52} y={24} width={212} height={52} rx={9} />
        <text className="ov3878-cap ov3878-s ov3878-c0" x={160} y={100}>[1] has OR 1, which is inside: good</text>
        <text className="ov3878-cap ov3878-s ov3878-c1" x={160} y={100}>[1, 3] has OR 3, which is inside: good</text>
        <text className="ov3878-cap ov3878-s ov3878-c2" x={160} y={100}>[1, 3, 2] has OR 3 again: good</text>
        <text className="ov3878-cap ov3878-s ov3878-c3 ov3878-e" x={160} y={100}>Goal: count subarrays whose OR is one of their own values</text>
        <text className="ov3878-d" x={160} y={130}>OR = bitwise OR of the window; each window is checked once</text>
      </svg>
      <figcaption>Count subarrays whose bitwise OR equals one of the values inside that same subarray.</figcaption>
    </figure>
  )
}
