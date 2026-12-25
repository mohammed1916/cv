const CSS = `
.ov3972{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3972 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3972-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3972-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3972-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3972-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3972-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3972-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3972-s{opacity:0;animation:ov3972-w 16s infinite}
.ov3972-c0{animation-delay:0s}
.ov3972-c1{animation-delay:4s}
.ov3972-c2{animation-delay:8s}
.ov3972-c3{animation-delay:12s}
@keyframes ov3972-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3972 *{animation:none!important}.ov3972-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3972" aria-label="Positive subarray sums compared by their decimal digits at the first and last position">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3972-b" x={40} y={34} width={240} height={36} rx={8} />
        <text className="ov3972-t" x={160} y={52}>subarray with sum 1 2 3 4 digits</text>
        <rect className="ov3972-hi ov3972-s ov3972-c1" x={40} y={34} width={36} height={36} rx={8} />
        <rect className="ov3972-hi ov3972-s ov3972-c1" x={244} y={34} width={36} height={36} rx={8} />
        <text className="ov3972-d ov3972-s ov3972-c1" x={160} y={90}>first digit 1 and last digit 4: no match</text>
        <text className="ov3972-d ov3972-s ov3972-c2" x={160} y={110}>sum 5 ... 5: first and last digit equal, counted</text>
        <text className="ov3972-cap ov3972-s ov3972-c0" x={160} y={150}>Only positive sums can count</text>
        <text className="ov3972-cap ov3972-s ov3972-c1" x={160} y={150}>Compare the first and last decimal digit of the sum</text>
        <text className="ov3972-cap ov3972-s ov3972-c2" x={160} y={150}>Count the subarrays where they match</text>
        <text className="ov3972-cap ov3972-s ov3972-c3 ov3972-e" x={160} y={172}>Goal: total count of matching subarrays</text>
      </svg>
      <figcaption>Count the subarrays whose positive sum has the same digit at its first and last position, comparing sums through their decimal digits.</figcaption>
    </figure>
  )
}
