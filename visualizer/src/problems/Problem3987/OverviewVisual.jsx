const CSS = `
.ov3987{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3987 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3987-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3987-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3987-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3987-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3987-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3987-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3987-s{opacity:0;animation:ov3987-w 16s infinite}
.ov3987-c0{animation-delay:0s}
.ov3987-c1{animation-delay:4s}
.ov3987-c2{animation-delay:8s}
.ov3987-c3{animation-delay:12s}
@keyframes ov3987-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3987 *{animation:none!important}.ov3987-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const demand = [3, 4, 2]
  return (
    <figure className="ov3987" aria-label="A tank with free units drained by demands; refills of fixed size are bought only when a demand cannot be covered">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3987-b" x={40} y={30} width={60} height={110} rx={8} />
        <rect className="ov3987-hi" x={40} y={70} width={60} height={70} rx={8} />
        <text className="ov3987-t" x={70} y={155}>tank</text>
        {demand.map((d, i) => (
          <g key={i}>
            <rect className="ov3987-b" x={130 + i * 60} y={50} width={48} height={28} rx={6} />
            <text className="ov3987-t" x={154 + i * 60} y={64}>{'demand ' + d}</text>
          </g>
        ))}
        <text className="ov3987-d ov3987-s ov3987-c1" x={160} y={110}>demand 4 exceeds what is left: buy a refill</text>
        <text className="ov3987-d ov3987-s ov3987-c2" x={160} y={128}>refill costs go up each time they are bought</text>
        <text className="ov3987-cap ov3987-s ov3987-c0" x={160} y={156}>Free units drain with each demand</text>
        <text className="ov3987-cap ov3987-s ov3987-c1" x={160} y={156}>Buy a refill only when a demand is uncovered</text>
        <text className="ov3987-cap ov3987-s ov3987-c2" x={160} y={156}>Escalating prices add up in order</text>
        <text className="ov3987-cap ov3987-s ov3987-c3 ov3987-e" x={160} y={176}>Goal: total cost to process all demands</text>
      </svg>
      <figcaption>A tank starts with k free units and each demand drains it. Refills of fixed size cost more each time, so buy only when a demand cannot be covered and add up the escalating prices.</figcaption>
    </figure>
  )
}
