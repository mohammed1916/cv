const CSS = `
.ov4000{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4000 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4000-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4000-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4000-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4000-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4000-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4000-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4000-s{opacity:0;animation:ov4000-w 16s infinite}
.ov4000-c0{animation-delay:0s}
.ov4000-c1{animation-delay:4s}
.ov4000-c2{animation-delay:8s}
.ov4000-c3{animation-delay:12s}
@keyframes ov4000-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4000 *{animation:none!important}.ov4000-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const d = ['7', '5', '2']
  return (
    <figure className="ov4000" aria-label="Digits filled from the left with the largest digit that still fits the remaining digit sum">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {d.map((x, i) => (
          <g key={i}>
            <rect className="ov4000-b" x={60 + i * 62} y={40} width={50} height={36} rx={6} />
            <text className="ov4000-t" x={85 + i * 62} y={58}>{x}</text>
          </g>
        ))}
        <rect className="ov4000-hi ov4000-s ov4000-c1" x={56} y={36} width={58} height={44} rx={8} />
        <text className="ov4000-d ov4000-s ov4000-c1" x={100} y={100}>first digit 9 fits the sum 14</text>
        <text className="ov4000-d ov4000-s ov4000-c2" x={160} y={120}>remaining sum 5: next largest digit that fits</text>
        <text className="ov4000-cap ov4000-s ov4000-c0" x={160} y={150}>Length n and digit sum s are given</text>
        <text className="ov4000-cap ov4000-s ov4000-c1" x={160} y={150}>Place the largest digit that still fits</text>
        <text className="ov4000-cap ov4000-s ov4000-c2" x={160} y={150}>Repeat with the reduced remaining sum</text>
        <text className="ov4000-cap ov4000-s ov4000-c3 ov4000-e" x={160} y={172}>Goal: largest number with that digit sum</text>
      </svg>
      <figcaption>Fill the digits from the left with the largest digit that still fits the remaining sum; the result is the largest number of at most n digits with that digit sum.</figcaption>
    </figure>
  )
}
