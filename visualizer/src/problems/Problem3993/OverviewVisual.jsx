const CSS = `
.ov3993{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3993 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3993-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3993-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3993-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3993-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3993-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3993-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3993-s{opacity:0;animation:ov3993-w 16s infinite}
.ov3993-c0{animation-delay:0s}
.ov3993-c1{animation-delay:4s}
.ov3993-c2{animation-delay:8s}
.ov3993-c3{animation-delay:12s}
@keyframes ov3993-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3993 *{animation:none!important}.ov3993-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const pts = [[30, 120], [70, 40], [110, 100], [150, 30], [190, 90]]
  return (
    <figure className="ov3993" aria-label="A zigzag climbing on up moves and dropping by the smallest amount on down moves, with the highest point kept">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <path className="ov3993-ln" d="M30 120 L70 40 L110 100 L150 30 L190 90" fill="none" />
        {pts.map(([x, y], i) => (
          <circle key={i} className="ov3993-b" cx={x} cy={y} r={7} />
        ))}
        <circle className="ov3993-hi ov3993-s ov3993-c2" cx={150} cy={30} r={11} />
        <text className="ov3993-d ov3993-s ov3993-c2" x={180} y={24}>highest point 30</text>
        <text className="ov3993-d ov3993-s ov3993-c1" x={100} y={160}>up moves climb as far as they can</text>
        <text className="ov3993-cap ov3993-s ov3993-c0" x={160} y={142}>Start from the start value</text>
        <text className="ov3993-cap ov3993-s ov3993-c1" x={160} y={142}>Climb on up moves, drop by the least on down moves</text>
        <text className="ov3993-cap ov3993-s ov3993-c2" x={160} y={142}>The highest point reached is tracked</text>
        <text className="ov3993-cap ov3993-s ov3993-c3 ov3993-e" x={160} y={170}>Goal: the highest value the zigzag reaches</text>
      </svg>
      <figcaption>Zigzag up and down from a start value, climbing as far as each step allows on the up moves and dropping by the smallest amount on the down moves. The highest point reached is the answer.</figcaption>
    </figure>
  )
}
