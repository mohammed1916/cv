const CSS = `
.ov3915{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3915 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3915-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3915-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3915-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3915-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3915-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3915-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3915-s{opacity:0;animation:ov3915-w 16s infinite}
.ov3915-c0{animation-delay:0s}
.ov3915-c1{animation-delay:4s}
.ov3915-c2{animation-delay:8s}
.ov3915-c3{animation-delay:12s}
@keyframes ov3915-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3915 *{animation:none!important}.ov3915-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [3, 7, 2, 6, 1]
  return (
    <figure className="ov3915" aria-label="Alternating up and down moves between indices at least k apart, tracking the best sum at each index">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <circle className="ov3915-b" cx={36 + i * 62} cy={100} r={18} />
            <text className="ov3915-t" x={36 + i * 62} y={100}>{x}</text>
          </g>
        ))}
        <path className="ov3915-hi ov3915-s ov3915-c1" d="M36 82 Q 67 30 98 82" fill="none" strokeWidth={2.5} />
        <path className="ov3915-hi ov3915-s ov3915-c2" d="M98 82 Q 160 30 222 82" fill="none" strokeWidth={2.5} />
        <path className="ov3915-ln ov3915-s ov3915-c3" d="M160 118 Q 190 150 222 118" fill="none" />
        <text className="ov3915-d ov3915-s ov3915-c1" x={67} y={40}>up to 7</text>
        <text className="ov3915-d ov3915-s ov3915-c2" x={160} y={34}>down to 2 is allowed: distance at least k</text>
        <text className="ov3915-cap ov3915-s ov3915-c0" x={160} y={160}>Start a singleton at any index</text>
        <text className="ov3915-cap ov3915-s ov3915-c1" x={160} y={160}>Step up to a larger value, then down</text>
        <text className="ov3915-cap ov3915-s ov3915-c2" x={160} y={160}>Keep the best sum ending at each index</text>
        <text className="ov3915-cap ov3915-s ov3915-c3 ov3915-e" x={160} y={160}>Goal: the maximum alternating sum, rebuilt as a path</text>
      </svg>
      <figcaption>Activate distant predecessors, query opposite-direction DP states, and reconstruct an optimal zigzag subsequence.</figcaption>
    </figure>
  )
}
