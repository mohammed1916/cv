const CSS = `
.ov3953{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3953 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3953-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3953-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3953-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3953-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3953-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3953-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3953-s{opacity:0;animation:ov3953-w 16s infinite}
.ov3953-c0{animation-delay:0s}
.ov3953-c1{animation-delay:4s}
.ov3953-c2{animation-delay:8s}
.ov3953-c3{animation-delay:12s}
@keyframes ov3953-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3953 *{animation:none!important}.ov3953-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const vals = [6, 10, 15]
  return (
    <figure className="ov3953" aria-label="Each index tries each final value, paying one change for every neighbour that shares a factor">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {vals.map((v, i) => (
          <g key={i}>
            <rect className="ov3953-b" x={40 + i * 92} y={36} width={64} height={36} rx={7} />
            <text className="ov3953-t" x={72 + i * 92} y={54}>{v}</text>
          </g>
        ))}
        <path className="ov3953-hi ov3953-s ov3953-c1" d="M104 36 Q 136 14 168 36 M168 72 L 176 72" fill="none" strokeWidth={2} />
        <text className="ov3953-d ov3953-s ov3953-c1" x={136} y={24}>6 and 10 share factor 2: pay 1</text>
        <text className="ov3953-d ov3953-s ov3953-c2" x={160} y={100}>score = value kept minus total change cost</text>
        <text className="ov3953-cap ov3953-s ov3953-c0" x={160} y={142}>Try a candidate index and a final value</text>
        <text className="ov3953-cap ov3953-s ov3953-c1" x={160} y={142}>Neighbours sharing a factor cost one change each</text>
        <text className="ov3953-cap ov3953-s ov3953-c2" x={160} y={142}>Keep the best value minus cost</text>
        <text className="ov3953-cap ov3953-s ov3953-c3 ov3953-e" x={160} y={168}>Goal: the best score over all choices</text>
      </svg>
      <figcaption>Try each index and each final value, pay one change for each neighbour that shares a factor, and keep the best value minus cost.</figcaption>
    </figure>
  )
}
