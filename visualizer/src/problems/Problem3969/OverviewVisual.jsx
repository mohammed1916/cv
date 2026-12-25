const CSS = `
.ov3969{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3969 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3969-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3969-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3969-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3969-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3969-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3969-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3969-s{opacity:0;animation:ov3969-w 16s infinite}
.ov3969-c0{animation-delay:0s}
.ov3969-c1{animation-delay:4s}
.ov3969-c2{animation-delay:8s}
.ov3969-c3{animation-delay:12s}
@keyframes ov3969-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3969 *{animation:none!important}.ov3969-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [1, 4, 2]
  return (
    <figure className="ov3969" aria-label="Every subarray grown from each start, reading the first and last digit of its sum against the target">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3969-b" x={40 + i * 60} y={40} width={44} height={34} rx={6} />
            <text className="ov3969-t" x={62 + i * 60} y={57}>{x}</text>
          </g>
        ))}
        <rect className="ov3969-hi ov3969-s ov3969-c1" x={36} y={36} width={112} height={42} rx={8} />
        <text className="ov3969-d ov3969-s ov3969-c1" x={92} y={96}>sum 5: first digit 5, last digit 5</text>
        <rect className="ov3969-hi ov3969-s ov3969-c2" x={36} y={36} width={172} height={42} rx={8} />
        <text className="ov3969-d ov3969-s ov3969-c2" x={160} y={120}>sum 7: count only if both digits match the target</text>
        <text className="ov3969-cap ov3969-s ov3969-c0" x={160} y={152}>Start at index 0 and grow the subarray</text>
        <text className="ov3969-cap ov3969-s ov3969-c1" x={160} y={152}>Read the first and last digit of each sum</text>
        <text className="ov3969-cap ov3969-s ov3969-c2" x={160} y={152}>Count the subarrays where both match the target</text>
        <text className="ov3969-cap ov3969-s ov3969-c3 ov3969-e" x={160} y={172}>Goal: number of subarrays matching the target digit</text>
      </svg>
      <figcaption>Grow every subarray from each start index, read the first and last digit of its sum, and count the subarrays where both match the target digit.</figcaption>
    </figure>
  )
}
