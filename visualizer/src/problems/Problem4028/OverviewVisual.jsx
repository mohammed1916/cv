const CSS = `
.ov4028{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4028 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4028-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4028-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4028-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4028-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4028-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4028-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4028-s{opacity:0;animation:ov4028-w 16s infinite}
.ov4028-c0{animation-delay:0s}
.ov4028-c1{animation-delay:4s}
.ov4028-c2{animation-delay:8s}
.ov4028-c3{animation-delay:12s}
@keyframes ov4028-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4028 *{animation:none!important}.ov4028-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4028" aria-label="Each rotation tried, with every mirrored letter pair priced by the shorter walk around the alphabet">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {'abca'.split('').map((x, i) => (
          <g key={i}>
            <rect className="ov4028-b" x={34 + i * 60} y={40} width={44} height={36} rx={6} />
            <text className="ov4028-t" x={56 + i * 60} y={58}>{x}</text>
          </g>
        ))}
        <path className="ov4028-hi ov4028-s ov4028-c1" d="M56 80 Q 130 116 204 80" fill="none" strokeWidth={2} />
        <text className="ov4028-d ov4028-s ov4028-c1" x={130} y={112}>a and a: cost 0</text>
        <path className="ov4028-hi ov4028-s ov4028-c2" d="M116 80 Q 160 130 164 80" fill="none" strokeWidth={2} strokeDasharray="4 3" />
        <text className="ov4028-d ov4028-s ov4028-c2" x={160} y={144}>b and c: alphabet walk of 1</text>
        <text className="ov4028-cap ov4028-s ov4028-c0" x={160} y={168}>Try each rotation of the string</text>
        <text className="ov4028-cap ov4028-s ov4028-c1" x={160} y={168}>Price each mirrored letter pair</text>
        <text className="ov4028-cap ov4028-s ov4028-c3 ov4028-e" x={160} y={178}>Goal: cheapest rotation total</text>
      </svg>
      <figcaption>Try each rotation, then price every mirrored letter pair by the shorter walk around the alphabet and keep the cheapest total.</figcaption>
    </figure>
  )
}
