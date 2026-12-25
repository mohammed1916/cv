const CSS = `
.ov3943{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3943 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3943-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3943-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3943-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3943-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3943-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3943-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3943-s{opacity:0;animation:ov3943-w 16s infinite}
.ov3943-c0{animation-delay:0s}
.ov3943-c1{animation-delay:4s}
.ov3943-c2{animation-delay:8s}
.ov3943-c3{animation-delay:12s}
@keyframes ov3943-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3943 *{animation:none!important}.ov3943-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [2, 3, 3, 5]
  return (
    <figure className="ov3943" aria-label="Range increments applied to one array, then each query counts matching values in a frequency table">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3943-b" x={34 + i * 58} y={40} width={44} height={34} rx={6} />
            <text className="ov3943-t" x={56 + i * 58} y={57}>{x}</text>
          </g>
        ))}
        <rect className="ov3943-hi ov3943-s ov3943-c1" x={92} y={36} width={100} height={42} rx={8} />
        <text className="ov3943-d ov3943-s ov3943-c1" x={142} y={96}>range +1 over these indices</text>
        <text className="ov3943-t ov3943-s ov3943-c2" x={160} y={118}>frequency: 3 appears 2 times</text>
        <text className="ov3943-cap ov3943-s ov3943-c0" x={160} y={150}>Apply each range increment to the array</text>
        <text className="ov3943-cap ov3943-s ov3943-c1" x={160} y={150}>Values shift as the ranges land on them</text>
        <text className="ov3943-cap ov3943-s ov3943-c2" x={160} y={150}>Look up matching values in a frequency table</text>
        <text className="ov3943-cap ov3943-s ov3943-c3 ov3943-e" x={160} y={170}>Goal: pair counts for each sum query</text>
      </svg>
      <figcaption>Apply range increments to nums2 directly, and answer each sum query by counting matching values in a frequency table.</figcaption>
    </figure>
  )
}
