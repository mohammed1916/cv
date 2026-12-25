const CSS = `
.ov3984{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3984 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3984-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3984-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3984-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3984-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3984-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3984-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3984-s{opacity:0;animation:ov3984-w 16s infinite}
.ov3984-c0{animation-delay:0s}
.ov3984-c1{animation-delay:4s}
.ov3984-c2{animation-delay:8s}
.ov3984-c3{animation-delay:12s}
@keyframes ov3984-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3984 *{animation:none!important}.ov3984-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [3, 4, 6, 1, 9]
  return (
    <figure className="ov3984" aria-label="For a divisor k, multiples of k in a slice earn their value and everything else costs it; the best slice is kept">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className={x % 3 === 0 ? 'ov3984-hi' : 'ov3984-b'} x={24 + i * 56} y={40} width={44} height={36} rx={6} />
            <text className="ov3984-t" x={46 + i * 56} y={58}>{x}</text>
          </g>
        ))}
        <rect className="ov3984-hi ov3984-s ov3984-c1" x={20} y={36} width={112} height={44} rx={8} fill="none" />
        <text className="ov3984-d ov3984-s ov3984-c1" x={76} y={98}>k = 3: 3 and 6 earn, 4 costs</text>
        <text className="ov3984-d ov3984-s ov3984-c2" x={160} y={122}>slice score is earn minus cost, best kept</text>
        <text className="ov3984-cap ov3984-s ov3984-c0" x={160} y={154}>Pick a divisor k</text>
        <text className="ov3984-cap ov3984-s ov3984-c1" x={160} y={154}>Multiples of k earn their value, others cost it</text>
        <text className="ov3984-cap ov3984-s ov3984-c2" x={160} y={154}>Compare the best contiguous slice for each k</text>
        <text className="ov3984-cap ov3984-s ov3984-c3 ov3984-e" x={160} y={174}>Goal: the best slice score over all divisors</text>
      </svg>
      <figcaption>Pick a divisor k and a contiguous slice: multiples of k earn their value, everything else costs it, and the best slice for each k is compared.</figcaption>
    </figure>
  )
}
