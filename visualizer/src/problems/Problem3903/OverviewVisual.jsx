const CSS = `
.ov3903{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3903 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3903-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3903-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3903-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3903-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3903-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3903-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3903-s{opacity:0;animation:ov3903-w 16s infinite}
.ov3903-c0{animation-delay:0s}
.ov3903-c1{animation-delay:4s}
.ov3903-c2{animation-delay:8s}
.ov3903-c3{animation-delay:12s}
@keyframes ov3903-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3903 *{animation:none!important}.ov3903-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [5, 2, 6, 1, 4]
  return (
    <figure className="ov3903" aria-label="Suffix minima and prefix maxima mark the first index whose two sides fit the threshold">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3903-b" x={34 + i * 56} y={40} width={44} height={36} rx={6} />
            <text className="ov3903-t" x={56 + i * 56} y={58}>{x}</text>
            <text className="ov3903-d" x={56 + i * 56} y={92}>{'max left ' + Math.max(...v.slice(0, i + 1))}</text>
          </g>
        ))}
        <rect className="ov3903-hi ov3903-s ov3903-c1" x={144} y={36} width={52} height={44} rx={7} />
        <text className="ov3903-d ov3903-s ov3903-c2" x={160} y={116}>right side minimum taken from the end</text>
        <text className="ov3903-cap ov3903-s ov3903-c0" x={160} y={148}>Prefix maxima grow from the left</text>
        <text className="ov3903-cap ov3903-s ov3903-c1" x={160} y={148}>Suffix minima are read from the right</text>
        <text className="ov3903-cap ov3903-s ov3903-c2" x={160} y={148}>Compare the two sides at each index</text>
        <text className="ov3903-cap ov3903-s ov3903-c3 ov3903-e" x={160} y={148}>Goal: the first index within the threshold</text>
      </svg>
      <figcaption>Track inclusive suffix minima and prefix maxima to find the first index within the instability threshold.</figcaption>
    </figure>
  )
}
