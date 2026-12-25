const CSS = `
.ov3930{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3930 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3930-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3930-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3930-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3930-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3930-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3930-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3930-s{opacity:0;animation:ov3930-w 16s infinite}
.ov3930-c0{animation-delay:0s}
.ov3930-c1{animation-delay:4s}
.ov3930-c2{animation-delay:8s}
.ov3930-c3{animation-delay:12s}
@keyframes ov3930-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3930 *{animation:none!important}.ov3930-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const sorted = [2, 4, 4, 7, 9]
  return (
    <figure className="ov3930" aria-label="A sorted list where each insertion is followed by the k-th largest value raising the power">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {sorted.map((x, i) => (
          <g key={i}>
            <rect className="ov3930-b" x={22 + i * 56} y={40} width={44} height={34} rx={6} />
            <text className="ov3930-t" x={44 + i * 56} y={57}>{x}</text>
          </g>
        ))}
        <rect className="ov3930-hi ov3930-s ov3930-c1" x={22 + 3 * 56} y={36} width={44} height={42} rx={7} />
        <text className="ov3930-d ov3930-s ov3930-c1" x={160} y={96}>insert 7 keeps the list sorted; k-th largest is 7</text>
        <text className="ov3930-d ov3930-s ov3930-c2" x={160} y={112}>power p raised to that value, modulo 1000000007</text>
        <text className="ov3930-cap ov3930-s ov3930-c0" x={160} y={150}>Insert a value into the sorted list</text>
        <text className="ov3930-cap ov3930-s ov3930-c1" x={160} y={150}>Pick the k-th largest, duplicates counted</text>
        <text className="ov3930-cap ov3930-s ov3930-c2" x={160} y={150}>Raise p to that power each round</text>
        <text className="ov3930-cap ov3930-s ov3930-c3 ov3930-e" x={160} y={150}>Goal: the running power after each insertion</text>
      </svg>
      <figcaption>Insert each value into a sorted list, pick the k-th largest element with duplicates counted, and raise p to that power modulo 1000000007.</figcaption>
    </figure>
  )
}
