const CSS = `
.ov3940{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3940 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3940-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3940-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3940-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3940-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3940-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3940-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3940-s{opacity:0;animation:ov3940-w 16s infinite}
.ov3940-c0{animation-delay:0s}
.ov3940-c1{animation-delay:4s}
.ov3940-c2{animation-delay:8s}
.ov3940-c3{animation-delay:12s}
@keyframes ov3940-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3940 *{animation:none!important}.ov3940-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const a = [1, 1, 1, 2, 3, 3]
  return (
    <figure className="ov3940" aria-label="A sorted array walked once, keeping each value only while it has been kept fewer than k times">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {a.map((x, i) => (
          <g key={i}>
            <rect className="ov3940-b" x={22 + i * 48} y={40} width={40} height={34} rx={6} />
            <text className="ov3940-t" x={42 + i * 48} y={57}>{x}</text>
          </g>
        ))}
        <rect className="ov3940-hi ov3940-s ov3940-c0" x={18} y={36} width={48} height={42} rx={8} />
        <rect className="ov3940-hi ov3940-s ov3940-c1" x={66} y={36} width={48} height={42} rx={8} />
        <text className="ov3940-d ov3940-s ov3940-c2" x={160} y={100}>third 1 skipped: already kept twice (k = 2)</text>
        <text className="ov3940-cap ov3940-s ov3940-c0" x={160} y={140}>Walk the sorted array once</text>
        <text className="ov3940-cap ov3940-s ov3940-c1" x={160} y={140}>Keep a value while its kept count is below k</text>
        <text className="ov3940-cap ov3940-s ov3940-c2" x={160} y={140}>Extra copies of a value are dropped</text>
        <text className="ov3940-cap ov3940-s ov3940-c3 ov3940-e" x={160} y={140}>Goal: the array with each value limited to k copies</text>
      </svg>
      <figcaption>Walk the sorted array once and keep a value only while it has been kept fewer than k times.</figcaption>
    </figure>
  )
}
