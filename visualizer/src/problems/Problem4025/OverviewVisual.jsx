const CSS = `
.ov4025{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4025 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4025-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4025-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4025-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4025-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4025-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4025-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4025-s{opacity:0;animation:ov4025-w 16s infinite}
.ov4025-c0{animation-delay:0s}
.ov4025-c1{animation-delay:4s}
.ov4025-c2{animation-delay:8s}
.ov4025-c3{animation-delay:12s}
@keyframes ov4025-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4025 *{animation:none!important}.ov4025-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4025" aria-label="Cars at synchronized lights, each choosing a light where it finds green, minimising the longest wait">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle className="ov4025-b" cx={70 + i * 90} cy={60} r={20} />
            <text className="ov4025-d" x={70 + i * 90} y={96}>{'light ' + i}</text>
          </g>
        ))}
        <circle className="ov4025-hi ov4025-s ov4025-c1" cx={160} cy={60} r={20} />
        <text className="ov4025-d ov4025-s ov4025-c1" x={160} y={34}>a car arrives on the green</text>
        <text className="ov4025-d ov4025-s ov4025-c2" x={160} y={124}>no green light: wait for the cycle rest</text>
        <text className="ov4025-cap ov4025-s ov4025-c0" x={160} y={156}>Each car may use any light</text>
        <text className="ov4025-cap ov4025-s ov4025-c1" x={160} y={156}>Zero wait if some light is green at its time</text>
        <text className="ov4025-cap ov4025-s ov4025-c2" x={160} y={156}>Otherwise wait until the cycle rest ends</text>
        <text className="ov4025-cap ov4025-s ov4025-c3 ov4025-e" x={160} y={176}>Goal: smallest possible maximum wait</text>
      </svg>
      <figcaption>Each car can use any light, so it waits zero when some light is green at its remainder and otherwise waits until the cycle rest.</figcaption>
    </figure>
  )
}
