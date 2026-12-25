const CSS = `
.ov3945{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3945 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3945-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3945-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3945-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3945-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3945-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3945-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3945-s{opacity:0;animation:ov3945-w 16s infinite}
.ov3945-c0{animation-delay:0s}
.ov3945-c1{animation-delay:4s}
.ov3945-c2{animation-delay:8s}
.ov3945-c3{animation-delay:12s}
@keyframes ov3945-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3945 *{animation:none!important}.ov3945-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const rows = [['3', 2], ['5', 1], ['9', 1]]
  return (
    <figure className="ov3945" aria-label="Each digit's count multiplied by the digit, then the products added up">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {rows.map(([d, c], i) => (
          <g key={d}>
            <rect className="ov3945-b" x={40} y={30 + i * 36} width={80} height={28} rx={6} />
            <text className="ov3945-t" x={80} y={44 + i * 36}>{'digit ' + d + ' x ' + c}</text>
            <text className="ov3945-t" x={200} y={44 + i * 36}>{'= ' + d * c}</text>
          </g>
        ))}
        <rect className="ov3945-hi ov3945-s ov3945-c1" x={40} y={30} width={80} height={28} rx={6} />
        <text className="ov3945-t ov3945-s ov3945-c2" x={160} y={150}>6 + 5 + 9 = 20</text>
        <text className="ov3945-cap ov3945-s ov3945-c0" x={160} y={172}>Count how often each digit appears</text>
        <text className="ov3945-cap ov3945-s ov3945-c1" x={160} y={172}>Multiply each digit by its count</text>
        <text className="ov3945-cap ov3945-s ov3945-c2" x={160} y={172}>Add the products</text>
        <text className="ov3945-cap ov3945-s ov3945-c3 ov3945-e" x={160} y={172}>Goal: the digit frequency score</text>
      </svg>
      <figcaption>Count how often each digit appears, then add each digit times its count.</figcaption>
    </figure>
  )
}
