const CSS = `
.ov4039{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4039 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4039-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4039-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4039-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4039-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4039-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4039-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4039-s{opacity:0;animation:ov4039-w 16s infinite}
.ov4039-c0{animation-delay:0s}
.ov4039-c1{animation-delay:4s}
.ov4039-c2{animation-delay:8s}
.ov4039-c3{animation-delay:12s}
@keyframes ov4039-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4039 *{animation:none!important}.ov4039-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4039" aria-label="Each code split into its width digit x and value y, with x raised to the power y by repeated squaring">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov4039-b" x={40} y={30} width={240} height={36} rx={8} />
        <text className="ov4039-t" x={160} y={48}>code 3 then 2 then 5 ...</text>
        <rect className="ov4039-hi ov4039-s ov4039-c1" x={40} y={28} width={60} height={40} rx={8} />
        <text className="ov4039-d ov4039-s ov4039-c1" x={70} y={86}>width digit 3 gives x</text>
        <text className="ov4039-d ov4039-s ov4039-c2" x={190} y={86}>the rest gives y</text>
        <text className="ov4039-t ov4039-s ov4039-c2" x={160} y={116}>x to the power y, by squaring</text>
        <text className="ov4039-cap ov4039-s ov4039-c0" x={160} y={154}>Read the width digit of each code</text>
        <text className="ov4039-cap ov4039-s ov4039-c1" x={160} y={154}>Split the code into x and y</text>
        <text className="ov4039-cap ov4039-s ov4039-c2" x={160} y={154}>Repeated squaring reduces modulo 1000000007</text>
        <text className="ov4039-cap ov4039-s ov4039-c3 ov4039-e" x={160} y={172}>Goal: sum of all decoded powers</text>
      </svg>
      <figcaption>Split each code by its width digit into x and y, then add x to the power y modulo 1000000007 using repeated squaring.</figcaption>
    </figure>
  )
}
