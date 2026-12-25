const CSS = `
.ov4033{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4033 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4033-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4033-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4033-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4033-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4033-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4033-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4033-s{opacity:0;animation:ov4033-w 16s infinite}
.ov4033-c0{animation-delay:0s}
.ov4033-c1{animation-delay:4s}
.ov4033-c2{animation-delay:8s}
.ov4033-c3{animation-delay:12s}
@keyframes ov4033-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4033 *{animation:none!important}.ov4033-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [1, 2, 2, 3, 3, 3]
  return (
    <figure className="ov4033" aria-label="For each range, the values inside are counted, and the range is valid when there are exactly k distinct values each appearing an even number of times">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov4033-b" x={22 + i * 48} y={46} width={40} height={34} rx={6} />
            <text className="ov4033-t" x={42 + i * 48} y={63}>{x}</text>
          </g>
        ))}
        <rect className="ov4033-hi ov4033-s ov4033-c1" x={18} y={42} width={100} height={42} rx={8} />
        <text className="ov4033-d ov4033-s ov4033-c1" x={68} y={100}>1, 2, 2: 1 appears once, so invalid</text>
        <rect className="ov4033-hi ov4033-s ov4033-c2" x={18} y={42} width={196} height={42} rx={8} />
        <text className="ov4033-d ov4033-s ov4033-c2" x={116} y={120}>1 2 2 3 3 3 is not all-even either</text>
        <text className="ov4033-cap ov4033-s ov4033-c0" x={160} y={160}>Count the values inside each range</text>
        <text className="ov4033-cap ov4033-s ov4033-c1" x={160} y={160}>Check distinct count equals k</text>
        <text className="ov4033-cap ov4033-s ov4033-c2" x={160} y={160}>Each count must be even</text>
        <text className="ov4033-cap ov4033-s ov4033-c3 ov4033-e" x={160} y={176}>Goal: number of valid ranges</text>
      </svg>
      <figcaption>For each range, count the values inside it: the range is valid when there are exactly k distinct values and every count is even.</figcaption>
    </figure>
  )
}
