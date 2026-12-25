const CSS = `
.ov3947{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3947 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3947-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3947-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3947-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3947-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3947-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3947-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3947-s{opacity:0;animation:ov3947-w 16s infinite}
.ov3947-c0{animation-delay:0s}
.ov3947-c1{animation-delay:4s}
.ov3947-c2{animation-delay:8s}
.ov3947-c3{animation-delay:12s}
@keyframes ov3947-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3947 *{animation:none!important}.ov3947-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3947" aria-label="A budget spent on item copies, where some copies earn a free copy of a related type">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3947-b" x={30} y={30} width={260} height={24} rx={6} />
        <text className="ov3947-d" x={160} y={46}>budget bar: spend on copies</text>
        <rect className="ov3947-hi ov3947-s ov3947-c1" x={30} y={30} width={120} height={24} rx={6} />
        <rect className="ov3947-b" x={30} y={70} width={100} height={30} rx={6} />
        <text className="ov3947-t" x={80} y={85}>item copy</text>
        <rect className="ov3947-hi ov3947-s ov3947-c2" x={150} y={70} width={100} height={30} rx={6} />
        <text className="ov3947-t ov3947-s ov3947-c2" x={200} y={85}>+1 free related</text>
        <text className="ov3947-cap ov3947-s ov3947-c0" x={160} y={130}>Spend the budget on copies of items</text>
        <text className="ov3947-cap ov3947-s ov3947-c1" x={160} y={130}>Some copies also grant a free related copy</text>
        <text className="ov3947-cap ov3947-s ov3947-c2" x={160} y={130}>Knapsack table keeps the best total per budget</text>
        <text className="ov3947-cap ov3947-s ov3947-c3 ov3947-e" x={160} y={160}>Goal: maximum items with the budget</text>
      </svg>
      <figcaption>Spend a budget on item copies where some copies earn a free copy of a related type, and maximize the total with a budget knapsack.</figcaption>
    </figure>
  )
}
