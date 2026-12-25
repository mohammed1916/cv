const CSS = `
.ov3927{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3927 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3927-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3927-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3927-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3927-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3927-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3927-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3927-s{opacity:0;animation:ov3927-w 16s infinite}
.ov3927-c0{animation-delay:0s}
.ov3927-c1{animation-delay:4s}
.ov3927-c2{animation-delay:8s}
.ov3927-c3{animation-delay:12s}
@keyframes ov3927-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3927 *{animation:none!important}.ov3927-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [12, 5, 6, 9]
  return (
    <figure className="ov3927" aria-label="Each value drops to the smallest present value that divides it, and those targets stay available">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3927-b" x={34 + i * 70} y={34} width={46} height={34} rx={6} />
            <text className="ov3927-t" x={57 + i * 70} y={51}>{x}</text>
          </g>
        ))}
        <path className="ov3927-hi ov3927-s ov3927-c1" d="M57 70 Q 90 104 122 70" fill="none" strokeWidth={2.5} />
        <text className="ov3927-d ov3927-s ov3927-c1" x={90} y={112}>12 drops to 6, its smallest present divisor</text>
        <path className="ov3927-hi ov3927-s ov3927-c2" d="M227 70 Q 250 104 268 70" fill="none" strokeWidth={2.5} />
        <text className="ov3927-cap ov3927-s ov3927-c0" x={160} y={150}>Each value looks for the smallest present divisor</text>
        <text className="ov3927-cap ov3927-s ov3927-c1" x={160} y={150}>Drop to that divisor when it is present</text>
        <text className="ov3927-cap ov3927-s ov3927-c2" x={160} y={150}>Targets stay in the array, so the scan picks them</text>
        <text className="ov3927-cap ov3927-s ov3927-c3 ov3927-e" x={160} y={150}>Goal: minimum total sum</text>
      </svg>
      <figcaption>Each value can drop to the smallest present value that divides it. Those targets always stay available, so the scan picks them directly.</figcaption>
    </figure>
  )
}
