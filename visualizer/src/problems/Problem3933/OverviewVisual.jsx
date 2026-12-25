const CSS = `
.ov3933{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3933 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3933-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3933-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3933-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3933-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3933-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3933-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3933-s{opacity:0;animation:ov3933-w 16s infinite}
.ov3933-c0{animation-delay:0s}
.ov3933-c1{animation-delay:4s}
.ov3933-c2{animation-delay:8s}
.ov3933-c3{animation-delay:12s}
@keyframes ov3933-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3933 *{animation:none!important}.ov3933-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const g = [[1, 0, 3], [0, 2, 0], [1, 0, 1]]
  return (
    <figure className="ov3933" aria-label="Each non-zero cell uses its own value as a radius and counts as a local maximum if nothing in that square is larger">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {g.map((row, r) => row.map((v, c) => (
          <g key={r + '-' + c}>
            <rect className="ov3933-b" x={80 + c * 50} y={12 + r * 46} width={42} height={38} rx={5} />
            <text className="ov3933-t" x={101 + c * 50} y={31 + r * 46}>{v}</text>
          </g>
        )))}
        <rect className="ov3933-hi ov3933-s ov3933-c0" x={72} y={4} width={150} height={150} rx={6} fill="none" />
        <rect className="ov3933-hi ov3933-s ov3933-c1" x={80} y={12} width={42} height={38} rx={5} />
        <text className="ov3933-d ov3933-s ov3933-c2" x={160} y={172}>3 is larger than everything in its radius: local maximum</text>
        <text className="ov3933-cap ov3933-s ov3933-c0" x={160} y={24}>Radius from the value of each cell</text>
        <text className="ov3933-cap ov3933-s ov3933-c1" x={160} y={24}>Test the square around the cell</text>
        <text className="ov3933-cap ov3933-s ov3933-c3 ov3933-e" x={160} y={24}>Goal: list of local maxima values</text>
      </svg>
      <figcaption>Each non-zero cell uses its own value as a radius and counts as a local maximum if no cell in that square sees a larger value.</figcaption>
    </figure>
  )
}
