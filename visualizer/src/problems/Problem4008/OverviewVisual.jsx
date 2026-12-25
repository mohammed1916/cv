const CSS = `
.ov4008{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4008 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4008-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4008-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4008-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4008-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4008-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4008-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4008-s{opacity:0;animation:ov4008-w 16s infinite}
.ov4008-c0{animation-delay:0s}
.ov4008-c1{animation-delay:4s}
.ov4008-c2{animation-delay:8s}
.ov4008-c3{animation-delay:12s}
@keyframes ov4008-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4008 *{animation:none!important}.ov4008-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4008" aria-label="Binary search over the starting strength, each guess replayed through the monsters to see if it passes">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <line className="ov4008-ln" x1={30} y1={80} x2={290} y2={80} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((x) => (
          <text key={x} className="ov4008-d" x={30 + x * 28} y={98}>{x * 10}</text>
        ))}
        <rect className="ov4008-hi ov4008-s ov4008-c1" x={30} y={56} width={112} height={44} rx={8} />
        <text className="ov4008-d ov4008-s ov4008-c1" x={86} y={48}>guess 30 fails: replay stops early</text>
        <rect className="ov4008-hi ov4008-s ov4008-c2" x={142} y={56} width={112} height={44} rx={8} />
        <text className="ov4008-d ov4008-s ov4008-c2" x={198} y={122}>guess 60 passes: search lower</text>
        <text className="ov4008-cap ov4008-s ov4008-c0" x={160} y={150}>Binary search the starting strength</text>
        <text className="ov4008-cap ov4008-s ov4008-c1" x={160} y={150}>Replay the monsters for each guess</text>
        <text className="ov4008-cap ov4008-s ov4008-c2" x={160} y={150}>Halve the range by the pass or fail result</text>
        <text className="ov4008-cap ov4008-s ov4008-c3 ov4008-e" x={160} y={172}>Goal: the least strength that defeats all monsters</text>
      </svg>
      <figcaption>Binary search the starting strength. Each guess replays the monsters, adding temporary boosts only to the comparison, and the least passing guess wins.</figcaption>
    </figure>
  )
}
