const CSS = `
.ov3916{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3916 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3916-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3916-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3916-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3916-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3916-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3916-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3916-s{opacity:0;animation:ov3916-w 16s infinite}
.ov3916-c0{animation-delay:0s}
.ov3916-c1{animation-delay:4s}
.ov3916-c2{animation-delay:8s}
.ov3916-c3{animation-delay:12s}
@keyframes ov3916-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3916 *{animation:none!important}.ov3916-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [1, 3, 2, 4]
  return (
    <figure className="ov3916" aria-label="An array whose neighbours alternate up and down, with the last step direction tracked for each value">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3916-b" x={34 + i * 70} y={60 - x * 8} width={44} height={36} rx={6} />
            <text className="ov3916-t" x={56 + i * 70} y={78 - x * 8}>{x}</text>
          </g>
        ))}
        <path className="ov3916-hi ov3916-s ov3916-c1" d="M78 40 L 148 56" fill="none" strokeWidth={2.5} />
        <path className="ov3916-hi ov3916-s ov3916-c2" d="M148 56 L 218 36" fill="none" strokeWidth={2.5} />
        <text className="ov3916-cap ov3916-s ov3916-c0" x={160} y={140}>Each step must alternate: up, down, up</text>
        <text className="ov3916-cap ov3916-s ov3916-c1" x={160} y={140}>Up from 1 to 3 is the first step</text>
        <text className="ov3916-cap ov3916-s ov3916-c2" x={160} y={140}>Down from 3 to 2 flips the direction</text>
        <text className="ov3916-cap ov3916-s ov3916-c3 ov3916-e" x={160} y={140}>Goal: count arrays with alternating steps</text>
        <text className="ov3916-d" x={160} y={164}>The last step direction is stored for each value</text>
      </svg>
      <figcaption>Count arrays whose neighbours differ and whose steps alternate up and down, tracking the last step for every value.</figcaption>
    </figure>
  )
}
