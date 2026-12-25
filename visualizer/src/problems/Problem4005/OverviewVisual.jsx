const CSS = `
.ov4005{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4005 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4005-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4005-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4005-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4005-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4005-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4005-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4005-s{opacity:0;animation:ov4005-w 16s infinite}
.ov4005-c0{animation-delay:0s}
.ov4005-c1{animation-delay:4s}
.ov4005-c2{animation-delay:8s}
.ov4005-c3{animation-delay:12s}
@keyframes ov4005-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4005 *{animation:none!important}.ov4005-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4005" aria-label="Values reached from the start by multiplying or dividing by a factor until all match one shared number">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[4, 8, 2].map((x, i) => (
          <g key={i}>
            <rect className="ov4005-b" x={40 + i * 90} y={36} width={60} height={36} rx={7} />
            <text className="ov4005-t" x={70 + i * 90} y={54}>{x}</text>
          </g>
        ))}
        <path className="ov4005-hi ov4005-s ov4005-c1" d="M100 54 L 130 54" strokeWidth={2} fill="none" />
        <text className="ov4005-d ov4005-s ov4005-c1" x={160} y={44}>8 divided by 2 to match 4</text>
        <path className="ov4005-hi ov4005-s ov4005-c2" d="M190 54 L 220 54" strokeWidth={2} fill="none" />
        <text className="ov4005-d ov4005-s ov4005-c2" x={236} y={96}>2 multiplied by 2 to match</text>
        <text className="ov4005-cap ov4005-s ov4005-c0" x={160} y={142}>Each value is a number that can scale</text>
        <text className="ov4005-cap ov4005-s ov4005-c1" x={160} y={142}>One move scales one value by a factor or divisor</text>
        <text className="ov4005-cap ov4005-s ov4005-c2" x={160} y={142}>Find the fewest moves to reach a shared number</text>
        <text className="ov4005-cap ov4005-s ov4005-c3 ov4005-e" x={160} y={168}>Goal: minimum moves to equalise the array</text>
      </svg>
      <figcaption>Each move scales one value up by a factor or down by an exact divisor. Find the fewest moves that bring every value in the array to a shared number.</figcaption>
    </figure>
  )
}
