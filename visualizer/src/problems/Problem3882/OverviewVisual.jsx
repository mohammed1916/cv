const CSS = `
.ov3882{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3882 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3882-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3882-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3882-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3882-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3882-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3882-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3882-s{opacity:0;animation:ov3882-w 16s infinite}
.ov3882-c0{animation-delay:0s}
.ov3882-c1{animation-delay:4s}
.ov3882-c2{animation-delay:8s}
.ov3882-c3{animation-delay:12s}
@keyframes ov3882-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3882 *{animation:none!important}.ov3882-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const cells = [[3, 1, 2], [0, 2, 1], [1, 3, 0]]
  return (
    <figure className="ov3882" aria-label="A 3 by 3 grid where every reachable XOR value is kept at each cell along right and down moves">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {cells.map((row, r) => row.map((v, c) => (
          <g key={r + '-' + c}>
            <rect className="ov3882-b" x={60 + c * 60} y={14 + r * 46} width={50} height={38} rx={6} />
            <text className="ov3882-t" x={85 + c * 60} y={33 + r * 46}>{v}</text>
          </g>
        )))}
        <rect className="ov3882-hi ov3882-s ov3882-c0" x={56} y={10} width={58} height={46} rx={7} />
        <rect className="ov3882-hi ov3882-s ov3882-c1" x={116} y={10} width={58} height={46} rx={7} />
        <rect className="ov3882-hi ov3882-s ov3882-c2" x={56} y={56} width={58} height={46} rx={7} />
        <rect className="ov3882-hi ov3882-s ov3882-c3" x={176} y={102} width={58} height={46} rx={7} />
        <text className="ov3882-cap ov3882-s ov3882-c0" x={160} y={160}>Start cell 3: XOR set {'{3}'}</text>
        <text className="ov3882-cap ov3882-s ov3882-c1" x={160} y={160}>Right to 1: XOR set {'{2, 0}'} (3 xor 1 = 2)</text>
        <text className="ov3882-cap ov3882-s ov3882-c2" x={160} y={160}>Keep every value, not only the smallest one</text>
        <text className="ov3882-cap ov3882-s ov3882-c3 ov3882-e" x={160} y={160}>Goal: the smallest XOR in the bottom-right set</text>
      </svg>
      <figcaption>Track every XOR value that reaches each cell, since a smaller partial XOR does not guarantee a smaller final one.</figcaption>
    </figure>
  )
}
