const CSS = `
.ov3960{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3960 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3960-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3960-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3960-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3960-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3960-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3960-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3960-s{opacity:0;animation:ov3960-w 16s infinite}
.ov3960-c0{animation-delay:0s}
.ov3960-c1{animation-delay:4s}
.ov3960-c2{animation-delay:8s}
.ov3960-c3{animation-delay:12s}
@keyframes ov3960-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3960 *{animation:none!important}.ov3960-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = ['1', '2', '1', '2', '2']
  return (
    <figure className="ov3960" aria-label="A sliding window whose values share one count level or split into two levels, one double the other">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3960-b" x={22 + i * 56} y={44} width={44} height={34} rx={6} />
            <text className="ov3960-t" x={44 + i * 56} y={61}>{x}</text>
          </g>
        ))}
        <rect className="ov3960-hi ov3960-s ov3960-c1" x={16} y={38} width={172} height={46} rx={9} />
        <text className="ov3960-d ov3960-s ov3960-c1" x={102} y={100}>value 1 appears twice, value 2 three times: not doubled</text>
        <rect className="ov3960-hi ov3960-s ov3960-c2" x={128} y={38} width={172} height={46} rx={9} />
        <text className="ov3960-d ov3960-s ov3960-c2" x={214} y={120}>counts 1 and 2 form two levels: valid</text>
        <text className="ov3960-cap ov3960-s ov3960-c0" x={160} y={154}>Grow a window across the array</text>
        <text className="ov3960-cap ov3960-s ov3960-c1" x={160} y={154}>Check the frequency of each value inside it</text>
        <text className="ov3960-cap ov3960-s ov3960-c2" x={160} y={154}>Keep the longest window that passes</text>
        <text className="ov3960-cap ov3960-s ov3960-c3 ov3960-e" x={160} y={172}>Goal: the longest balanced frequency window</text>
      </svg>
      <figcaption>Find the longest window that either repeats one value or whose distinct values come in exactly two frequency levels, one double the other.</figcaption>
    </figure>
  )
}
