const CSS = `
.ov3946{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3946 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3946-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3946-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3946-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3946-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3946-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3946-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3946-s{opacity:0;animation:ov3946-w 16s infinite}
.ov3946-c0{animation-delay:0s}
.ov3946-c1{animation-delay:4s}
.ov3946-c2{animation-delay:8s}
.ov3946-c3{animation-delay:12s}
@keyframes ov3946-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3946 *{animation:none!important}.ov3946-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3946" aria-label="Each bought type earns one free copy per multiple of its factor, and a budget table picks the best mix">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3946-b" x={24} y={28} width={130} height={40} rx={8} />
        <text className="ov3946-t" x={89} y={48}>type A, factor 2: cost 4</text>
        <rect className="ov3946-b" x={166} y={28} width={130} height={40} rx={8} />
        <text className="ov3946-t" x={231} y={48}>type B, factor 3: cost 5</text>
        <g className="ov3946-s ov3946-c1"><text className="ov3946-d" x={160} y={92}>buying 4 of A earns free copies at 2 and 4</text></g>
        <g className="ov3946-s ov3946-c2"><rect className="ov3946-hi" x={60} y={104} width={200} height={34} rx={8} /><text className="ov3946-t" x={160} y={121}>budget table picks first copies and extras</text></g>
        <text className="ov3946-cap ov3946-s ov3946-c0" x={160} y={160}>Each type has a price and a factor</text>
        <text className="ov3946-cap ov3946-s ov3946-c1" x={160} y={160}>Count bonus grants from multiples of the factor</text>
        <text className="ov3946-cap ov3946-s ov3946-c2" x={160} y={160}>Budget table chooses the best mix</text>
        <text className="ov3946-cap ov3946-s ov3946-c3 ov3946-e" x={160} y={176}>Goal: the maximum number of items within budget</text>
      </svg>
      <figcaption>Each bought type earns one grant per multiple of its factor, once. A budget table then chooses the best mix of first copies and extra copies.</figcaption>
    </figure>
  )
}
