const CSS = `
.ov3985{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3985 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3985-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3985-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3985-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3985-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3985-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3985-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3985-s{opacity:0;animation:ov3985-w 16s infinite}
.ov3985-c0{animation-delay:0s}
.ov3985-c1{animation-delay:4s}
.ov3985-c2{animation-delay:8s}
.ov3985-c3{animation-delay:12s}
@keyframes ov3985-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3985 *{animation:none!important}.ov3985-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [2, 5, 9, 5, 2, 7]
  return (
    <figure className="ov3985" aria-label="A palindrome grown outward from its centre, keeping the largest sum of any palindromic subarray">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3985-b" x={22 + i * 48} y={46} width={40} height={34} rx={6} />
            <text className="ov3985-t" x={42 + i * 48} y={63}>{x}</text>
          </g>
        ))}
        <rect className="ov3985-hi ov3985-s ov3985-c0" x={150} y={42} width={40} height={42} rx={7} />
        <rect className="ov3985-hi ov3985-s ov3985-c1" x={102} y={42} width={136} height={42} rx={7} />
        <rect className="ov3985-hi ov3985-s ov3985-c2" x={54} y={42} width={232} height={42} rx={7} />
        <text className="ov3985-d ov3985-s ov3985-c0" x={160} y={102}>centre 9</text>
        <text className="ov3985-d ov3985-s ov3985-c1" x={160} y={118}>5, 9, 5 mirror each other: sum 19</text>
        <text className="ov3985-d ov3985-s ov3985-c2" x={160} y={134}>2, 5, 9, 5, 2 is still a palindrome: sum 23</text>
        <text className="ov3985-cap ov3985-s ov3985-c0" x={160} y={162}>Start from a centre</text>
        <text className="ov3985-cap ov3985-s ov3985-c1" x={160} y={162}>Grow outward while both ends match</text>
        <text className="ov3985-cap ov3985-s ov3985-c2" x={160} y={162}>Keep the largest palindromic sum</text>
        <text className="ov3985-cap ov3985-s ov3985-c3 ov3985-e" x={160} y={176}>Goal: the largest palindromic subarray sum</text>
      </svg>
      <figcaption>Grow each palindrome outward from its center and keep the largest sum of any palindromic subarray.</figcaption>
    </figure>
  )
}
