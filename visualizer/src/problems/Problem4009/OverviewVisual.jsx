const CSS = `
.ov4009{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4009 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4009-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4009-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4009-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4009-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4009-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4009-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4009-s{opacity:0;animation:ov4009-w 16s infinite}
.ov4009-c0{animation-delay:0s}
.ov4009-c1{animation-delay:4s}
.ov4009-c2{animation-delay:8s}
.ov4009-c3{animation-delay:12s}
@keyframes ov4009-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4009 *{animation:none!important}.ov4009-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4009" aria-label="Cars take turns choosing one of two dispensers, waiting in a queue; the longest wait is minimised">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov4009-b" x={24} y={40} width={80} height={44} rx={8} />
        <text className="ov4009-t" x={64} y={62}>dispenser A</text>
        <rect className="ov4009-b" x={216} y={40} width={80} height={44} rx={8} />
        <text className="ov4009-t" x={256} y={62}>dispenser B</text>
        <rect className="ov4009-s ov4009-c1 ov4009-hi" x={130} y={44} width={60} height={36} rx={18} />
        <text className="ov4009-d ov4009-s ov4009-c1" x={160} y={34}>car 1 picks A</text>
        <rect className="ov4009-hi ov4009-s ov4009-c2" x={130} y={92} width={60} height={36} rx={18} />
        <text className="ov4009-d ov4009-s ov4009-c2" x={160} y={144}>car 2 picks B</text>
        <text className="ov4009-cap ov4009-s ov4009-c0" x={160} y={172}>Cars take turns choosing a dispenser with fuel</text>
        <text className="ov4009-cap ov4009-s ov4009-c1" x={160} y={172}>Each car waits for its chosen dispenser</text>
        <text className="ov4009-cap ov4009-s ov4009-c3 ov4009-e" x={160} y={172}>Goal: serve most cars, then minimise the longest wait</text>
      </svg>
      <figcaption>Cars take turns, in order, choosing one of two fuel dispensers with enough fuel; a car then waits for its dispenser, and the next car may choose once it starts. First serve as many cars as possible, then among those plans minimise the longest wait.</figcaption>
    </figure>
  )
}
