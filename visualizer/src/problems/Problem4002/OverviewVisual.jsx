const CSS = `
.ov4002{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4002 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4002-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4002-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4002-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4002-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4002-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4002-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4002-s{opacity:0;animation:ov4002-w 16s infinite}
.ov4002-c0{animation-delay:0s}
.ov4002-c1{animation-delay:4s}
.ov4002-c2{animation-delay:8s}
.ov4002-c3{animation-delay:12s}
@keyframes ov4002-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4002 *{animation:none!important}.ov4002-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4002" aria-label="Ordered splits of n into k positive parts, with splits where every part is odd removed because they give an odd product">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov4002-b" x={60} y={24} width={200} height={34} rx={8} />
        <text className="ov4002-t" x={160} y={41}>n split into k positive parts, ordered</text>
        <rect className="ov4002-b" x={60} y={72} width={200} height={34} rx={8} />
        <text className="ov4002-t" x={160} y={89}>all ordered splits: total count</text>
        <rect className="ov4002-hi ov4002-s ov4002-c1" x={60} y={120} width={200} height={34} rx={8} />
        <text className="ov4002-t ov4002-s ov4002-c1" x={160} y={137}>minus splits where every part is odd</text>
        <text className="ov4002-cap ov4002-s ov4002-c0" x={160} y={172}>Count all ordered splits first</text>
        <text className="ov4002-cap ov4002-s ov4002-c1" x={160} y={172}>Subtract the all-odd splits</text>
        <text className="ov4002-cap ov4002-s ov4002-c2" x={160} y={172}>What remains has an even product</text>
        <text className="ov4002-cap ov4002-s ov4002-c3 ov4002-e" x={160} y={172}>Goal: the final count</text>
      </svg>
      <figcaption>Count ordered splits of n into k positive parts, then remove the splits where every part is odd, since only those have an odd product.</figcaption>
    </figure>
  )
}
