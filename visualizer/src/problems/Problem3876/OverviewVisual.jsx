const CSS = `
.ov3876{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3876 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3876-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3876-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3876-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3876-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3876-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3876-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3876-s{opacity:0;animation:ov3876-w 16s infinite}
.ov3876-c0{animation-delay:0s}
.ov3876-c1{animation-delay:4s}
.ov3876-c2{animation-delay:8s}
.ov3876-c3{animation-delay:12s}
@keyframes ov3876-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3876 *{animation:none!important}.ov3876-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3876" aria-label="Odd values stay put while each even value subtracts a strictly smaller value">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 170" role="img" aria-hidden="true">
        {[7, 4, 9, 6].map((v, i) => (
          <g key={i}>
            <rect className="ov3876-b" x={40 + i * 66} y={30} width={48} height={36} rx={7} />
            <text className="ov3876-t" x={64 + i * 66} y={48}>{v}</text>
            <text className="ov3876-d" x={64 + i * 66} y={78}>{v % 2 ? 'odd' : 'even'}</text>
          </g>
        ))}
        <g className="ov3876-s ov3876-c0"><rect className="ov3876-hi" x={40} y={30} width={48} height={36} rx={7} /><rect className="ov3876-hi" x={106} y={30} width={48} height={36} rx={7} /></g>
        <g className="ov3876-s ov3876-c1">
          <rect className="ov3876-hi" x={172} y={30} width={48} height={36} rx={7} />
          <path className="ov3876-ln" d="M196 72 Q 150 112 130 72" />
          <text className="ov3876-t" x={160} y={118}>6 minus 4 = 2 (4 is strictly smaller)</text>
        </g>
        <g className="ov3876-s ov3876-c2"><rect className="ov3876-hi" x={238} y={30} width={48} height={36} rx={7} /><text className="ov3876-t" x={160} y={118}>Odd values keep their own number</text></g>
        <text className="ov3876-cap ov3876-s ov3876-c0" x={160} y={152}>Smallest odd is 7, smallest even is 4</text>
        <text className="ov3876-cap ov3876-s ov3876-c1" x={160} y={152}>Each even subtracts a smaller value</text>
        <text className="ov3876-cap ov3876-s ov3876-c2" x={160} y={152}>Odd values do not change</text>
        <text className="ov3876-cap ov3876-s ov3876-c3 ov3876-e" x={160} y={152}>Goal: one shared parity in the result</text>
      </svg>
      <figcaption>Like the first parity construction, but a value may only subtract a strictly smaller value.</figcaption>
    </figure>
  )
}
