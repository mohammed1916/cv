const CSS = `
.ov4024{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4024 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4024-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4024-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4024-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4024-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4024-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4024-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4024-s{opacity:0;animation:ov4024-w 16s infinite}
.ov4024-c0{animation-delay:0s}
.ov4024-c1{animation-delay:4s}
.ov4024-c2{animation-delay:8s}
.ov4024-c3{animation-delay:12s}
@keyframes ov4024-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4024 *{animation:none!important}.ov4024-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const d = [0, 1, 2]
  return (
    <figure className="ov4024" aria-label="Manhattan distance from each drone to the target, with drones out of range skipped and the nearest kept">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov4024-hi" x={130} y={72} width={60} height={34} rx={8} fill="none" />
        <text className="ov4024-t" x={160} y={90}>target</text>
        {d.map((_, i) => (
          <g key={i}>
            <circle className="ov4024-b" cx={60 + i * 100} cy={40 + i * 40} r={12} />
            <text className="ov4024-d" x={60 + i * 100} y={24 + i * 40}>{'drone ' + i}</text>
          </g>
        ))}
        <path className="ov4024-hi ov4024-s ov4024-c1" d="M60 80 L 130 90" strokeWidth={2} fill="none" />
        <text className="ov4024-d ov4024-s ov4024-c1" x={96} y={112}>distance 9 from drone 0 is too short: skip</text>
        <text className="ov4024-d ov4024-s ov4024-c2" x={200} y={150}>nearest reachable drone wins</text>
        <text className="ov4024-cap ov4024-s ov4024-c0" x={160} y={172}>Measure each drone's distance to the target</text>
        <text className="ov4024-cap ov4024-s ov4024-c3 ov4024-e" x={160} y={178}>Goal: index of the nearest reachable drone</text>
      </svg>
      <figcaption>Measure the Manhattan distance from each drone to the target, skip any drone whose range is too short, and keep the nearest reachable one; ties keep the earlier index.</figcaption>
    </figure>
  )
}
