const CSS = `
.ov4044{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4044 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4044-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4044-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4044-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4044-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4044-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4044-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4044-s{opacity:0;animation:ov4044-w 16s infinite}
.ov4044-c0{animation-delay:0s}
.ov4044-c1{animation-delay:4s}
.ov4044-c2{animation-delay:8s}
.ov4044-c3{animation-delay:12s}
@keyframes ov4044-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4044 *{animation:none!important}.ov4044-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [1, 0, 1, 1, 0]
  return (
    <figure className="ov4044" aria-label="A half-length window slid around the ring, counting shifts where the window holds more ones than the rest">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => {
          const a = (i / v.length) * Math.PI * 2 - Math.PI / 2
          return (
            <g key={i}>
              <circle className={x ? 'ov4044-hi' : 'ov4044-b'} cx={160 + Math.cos(a) * 60} cy={90 + Math.sin(a) * 60} r={14} />
              <text className="ov4044-t" x={160 + Math.cos(a) * 60} y={90 + Math.sin(a) * 60}>{x}</text>
            </g>
          )
        })}
        <path className="ov4044-hi ov4044-s ov4044-c1" d="M160 26 A 60 60 0 0 1 217 109" fill="none" strokeWidth={3} />
        <text className="ov4044-d ov4044-s ov4044-c1" x={160} y={150}>window of half length: 3 ones versus 2</text>
        <text className="ov4044-d ov4044-s ov4044-c2" x={160} y={166}>this shift is good: the window holds more</text>
        <text className="ov4044-cap ov4044-s ov4044-c0" x={160} y={178}>Slide a half-length window around the ring</text>
        <text className="ov4044-cap ov4044-s ov4044-c3 ov4044-e" x={160} y={178}>Goal: number of good shifts</text>
      </svg>
      <figcaption>Slide a half-length window around the ring; each shift is good when the window holds more than the rest.</figcaption>
    </figure>
  )
}
