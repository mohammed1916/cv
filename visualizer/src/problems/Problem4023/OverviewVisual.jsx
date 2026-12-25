const CSS = `
.ov4023{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4023 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4023-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4023-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4023-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4023-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4023-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4023-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4023-s{opacity:0;animation:ov4023-w 16s infinite}
.ov4023-c0{animation-delay:0s}
.ov4023-c1{animation-delay:4s}
.ov4023-c2{animation-delay:8s}
.ov4023-c3{animation-delay:12s}
@keyframes ov4023-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4023 *{animation:none!important}.ov4023-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4023" aria-label="Visited floors grow as one interval around the start, one end at a time, with the cheapest growth order kept">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <line className="ov4023-ln" x1={20} y1={90} x2={300} y2={90} />
        {[0, 1, 2, 3, 4].map((f) => (
          <g key={f}>
            <circle className="ov4023-b" cx={44 + f * 56} cy={90} r={10} />
            <text className="ov4023-d" x={44 + f * 56} y={114}>{f}</text>
          </g>
        ))}
        <rect className="ov4023-hi ov4023-s ov4023-c1" x={100} y={70} width={56} height={40} rx={10} />
        <rect className="ov4023-hi ov4023-s ov4023-c2" x={100} y={70} width={112} height={40} rx={10} />
        <text className="ov4023-d ov4023-s ov4023-c1" x={160} y={50}>start interval grows to the right</text>
        <text className="ov4023-d ov4023-s ov4023-c2" x={160} y={150}>cost = distance moved times requests still waiting</text>
        <text className="ov4023-cap ov4023-s ov4023-c0" x={160} y={172}>Visited floors form one interval around the start</text>
        <text className="ov4023-cap ov4023-s ov4023-c3 ov4023-e" x={160} y={172}>Goal: cheapest growth order</text>
      </svg>
      <figcaption>The visited floors always form one interval around the start. Growing it one end at a time costs the distance moved times the requests still waiting; the cheapest growth order is kept.</figcaption>
    </figure>
  )
}
