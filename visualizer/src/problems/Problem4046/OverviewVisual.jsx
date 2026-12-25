const CSS = `
.ov4046{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4046 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4046-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4046-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4046-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4046-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4046-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4046-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4046-s{opacity:0;animation:ov4046-w 16s infinite}
.ov4046-c0{animation-delay:0s}
.ov4046-c1{animation-delay:4s}
.ov4046-c2{animation-delay:8s}
.ov4046-c3{animation-delay:12s}
@keyframes ov4046-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4046 *{animation:none!important}.ov4046-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4046" aria-label="Cheapest-first search whose states remember direction and turns used, with the corner reached first giving the answer">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov4046-b" x={24} y={24} width={60} height={36} rx={7} />
        <text className="ov4046-t" x={54} y={42}>start</text>
        <rect className="ov4046-b" x={130} y={24} width={60} height={36} rx={7} />
        <text className="ov4046-t" x={160} y={42}>turn 1</text>
        <rect className="ov4046-hi ov4046-s ov4046-c2" x={236} y={24} width={60} height={36} rx={7} />
        <text className="ov4046-t ov4046-s ov4046-c2" x={266} y={42}>goal</text>
        <path className="ov4046-hi ov4046-s ov4046-c1" d="M84 42 L 130 42" strokeWidth={2} fill="none" />
        <path className="ov4046-hi ov4046-s ov4046-c2" d="M190 42 L 236 42" strokeWidth={2} fill="none" />
        <text className="ov4046-d ov4046-s ov4046-c1" x={160} y={84}>state: cell, direction, turns used</text>
        <text className="ov4046-d ov4046-s ov4046-c2" x={160} y={100}>first time the corner pops gives the answer</text>
        <text className="ov4046-cap ov4046-s ov4046-c0" x={160} y={150}>Cheapest-first search from the start</text>
        <text className="ov4046-cap ov4046-s ov4046-c1" x={160} y={150}>Each state remembers direction and turns</text>
        <text className="ov4046-cap ov4046-s ov4046-c2" x={160} y={150}>The first pop at the corner is optimal</text>
        <text className="ov4046-cap ov4046-s ov4046-c3 ov4046-e" x={160} y={172}>Goal: minimum cost with at most k turns</text>
      </svg>
      <figcaption>Run a cheapest-first search whose states also remember the direction and how many turns were spent; the first time the corner is popped gives the answer.</figcaption>
    </figure>
  )
}
