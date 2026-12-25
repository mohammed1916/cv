const CSS = `
.ov4036{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4036 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4036-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4036-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4036-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4036-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4036-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4036-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4036-s{opacity:0;animation:ov4036-w 16s infinite}
.ov4036-c0{animation-delay:0s}
.ov4036-c1{animation-delay:4s}
.ov4036-c2{animation-delay:8s}
.ov4036-c3{animation-delay:12s}
@keyframes ov4036-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4036 *{animation:none!important}.ov4036-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4036" aria-label="Each letter stands for a block of power-of-two copies of a, split greedily from the largest block down to build the greatest string">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[['8 a', 8], ['4 a', 4], ['2 a', 2], ['1 a', 1]].map(([lab], i) => (
          <g key={lab}>
            <rect className="ov4036-b" x={30 + i * 70} y={34} width={62} height={34} rx={6} />
            <text className="ov4036-t" x={61 + i * 70} y={51}>{lab}</text>
          </g>
        ))}
        <rect className="ov4036-hi ov4036-s ov4036-c1" x={30} y={30} width={62} height={42} rx={8} />
        <text className="ov4036-d ov4036-s ov4036-c1" x={61} y={90}>take the largest block first</text>
        <rect className="ov4036-hi ov4036-s ov4036-c2" x={100} y={30} width={62} height={42} rx={8} />
        <text className="ov4036-d ov4036-s ov4036-c2" x={160} y={122}>then the next largest block that fits</text>
        <text className="ov4036-cap ov4036-s ov4036-c0" x={160} y={154}>Each letter is a block of powers of two copies</text>
        <text className="ov4036-cap ov4036-s ov4036-c1" x={160} y={154}>Split the count greedily from the top block</text>
        <text className="ov4036-cap ov4036-s ov4036-c2" x={160} y={154}>Largest-first gives the greatest string</text>
        <text className="ov4036-cap ov4036-s ov4036-c3 ov4036-e" x={160} y={172}>Goal: lexicographically largest string</text>
      </svg>
      <figcaption>Each letter stands for a block of powers of two copies of a; split the count greedily from the largest block down to get the greatest string.</figcaption>
    </figure>
  )
}
