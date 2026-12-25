const CSS = `
.ov3994{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3994 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3994-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3994-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3994-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3994-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3994-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3994-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3994-s{opacity:0;animation:ov3994-w 16s infinite}
.ov3994-c0{animation-delay:0s}
.ov3994-c1{animation-delay:4s}
.ov3994-c2{animation-delay:8s}
.ov3994-c3{animation-delay:12s}
@keyframes ov3994-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3994 *{animation:none!important}.ov3994-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [2, 0, 1, 2, 1, 0]
  return (
    <figure className="ov3994" aria-label="Values sorted into three bands by adjacent swaps; each value passes only the earlier values of a higher band">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className={x === 2 ? 'ov3994-hi' : 'ov3994-b'} x={22 + i * 48} y={40} width={40} height={34} rx={6} />
            <text className="ov3994-t" x={42 + i * 48} y={57}>{x}</text>
          </g>
        ))}
        <path className="ov3994-hi ov3994-s ov3994-c1" d="M42 80 Q 90 104 138 80" fill="none" strokeWidth={2} />
        <text className="ov3994-d ov3994-s ov3994-c1" x={90} y={106}>a 2 passes the 0 and 1 to its right</text>
        <text className="ov3994-d ov3994-s ov3994-c2" x={160} y={128}>count each earlier higher-band value passed</text>
        <text className="ov3994-cap ov3994-s ov3994-c0" x={160} y={160}>Three bands: small, middle, large values</text>
        <text className="ov3994-cap ov3994-s ov3994-c1" x={160} y={160}>Each value passes earlier higher-band values</text>
        <text className="ov3994-cap ov3994-s ov3994-c2" x={160} y={160}>Sum the crossings for the minimum swaps</text>
        <text className="ov3994-cap ov3994-s ov3994-c3 ov3994-e" x={160} y={176}>Goal: minimum adjacent swaps to partition</text>
      </svg>
      <figcaption>Sort values into three bands with adjacent swaps, keeping the order inside each band free. Each value only has to pass the earlier values that belong to a higher band, and counting those gives the answer.</figcaption>
    </figure>
  )
}
