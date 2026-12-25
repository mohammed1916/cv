const CSS = `
.ov3976{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3976 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3976-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3976-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3976-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3976-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3976-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3976-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3976-s{opacity:0;animation:ov3976-w 16s infinite}
.ov3976-c0{animation-delay:0s}
.ov3976-c1{animation-delay:4s}
.ov3976-c2{animation-delay:8s}
.ov3976-c3{animation-delay:12s}
@keyframes ov3976-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3976 *{animation:none!important}.ov3976-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [3, -2, 4, 1]
  return (
    <figure className="ov3976" aria-label="One interval scaled by k or divided by k, then the best subarray found across the scaled values">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3976-b" x={30 + i * 66} y={60} width={52} height={34} rx={6} />
            <text className="ov3976-t" x={56 + i * 66} y={78}>{x}</text>
          </g>
        ))}
        <rect className="ov3976-hi ov3976-s ov3976-c1" x={24} y={54} width={130} height={46} rx={9} />
        <text className="ov3976-d ov3976-s ov3976-c1" x={90} y={116}>scaled by k: values become 2 times</text>
        <rect className="ov3976-hi ov3976-s ov3976-c2" x={24} y={54} width={270} height={46} rx={9} />
        <text className="ov3976-d ov3976-s ov3976-c2" x={160} y={134}>best subarray may overlap or sit beside it</text>
        <text className="ov3976-cap ov3976-s ov3976-c0" x={160} y={166}>Pick one nonempty interval to scale</text>
        <text className="ov3976-cap ov3976-s ov3976-c1" x={160} y={166}>Multiply or divide that block by k</text>
        <text className="ov3976-cap ov3976-s ov3976-c2" x={160} y={166}>Find the best subarray over the new values</text>
        <text className="ov3976-cap ov3976-s ov3976-c3 ov3976-e" x={160} y={178}>Goal: the best subarray sum after one scaling</text>
      </svg>
      <figcaption>Pick one nonempty interval and scale it by k or divide it by k. Then find the best subarray, which may overlap the scaled interval or sit beside it.</figcaption>
    </figure>
  )
}
