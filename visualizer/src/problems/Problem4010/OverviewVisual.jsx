const CSS = `
.ov4010{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4010 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4010-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4010-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4010-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4010-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4010-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4010-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4010-s{opacity:0;animation:ov4010-w 16s infinite}
.ov4010-c0{animation-delay:0s}
.ov4010-c1{animation-delay:4s}
.ov4010-c2{animation-delay:8s}
.ov4010-c3{animation-delay:12s}
@keyframes ov4010-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4010 *{animation:none!important}.ov4010-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4010" aria-label="Every pair scored as product divided by the square of its gcd, equal to the product of the two quotients">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[[4, 6], [3, 9], [5, 7]].map(([a, b], i) => (
          <g key={i}>
            <rect className="ov4010-b" x={34 + i * 94} y={30} width={84} height={40} rx={8} />
            <text className="ov4010-t" x={76 + i * 94} y={50}>{'(' + a + ', ' + b + ')'}</text>
          </g>
        ))}
        <rect className="ov4010-hi ov4010-s ov4010-c1" x={128} y={30} width={84} height={40} rx={8} />
        <text className="ov4010-d ov4010-s ov4010-c1" x={170} y={88}>gcd 3: 4/3 times 6/3 gives 8</text>
        <text className="ov4010-d ov4010-s ov4010-c2" x={160} y={106}>score for each pair is compared</text>
        <text className="ov4010-cap ov4010-s ov4010-c0" x={160} y={150}>Try every pair of values</text>
        <text className="ov4010-cap ov4010-s ov4010-c1" x={160} y={150}>Score = product divided by gcd squared</text>
        <text className="ov4010-cap ov4010-s ov4010-c2" x={160} y={150}>Keep the highest scoring pair</text>
        <text className="ov4010-cap ov4010-s ov4010-c3 ov4010-e" x={160} y={172}>Goal: largest pair strength</text>
      </svg>
      <figcaption>Try every pair and score it as the product divided by the square of its gcd, which equals the product of the two quotients by the gcd.</figcaption>
    </figure>
  )
}
