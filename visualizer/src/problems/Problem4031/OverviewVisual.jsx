const CSS = `
.ov4031{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4031 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4031-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4031-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4031-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4031-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4031-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4031-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4031-s{opacity:0;animation:ov4031-w 16s infinite}
.ov4031-c0{animation-delay:0s}
.ov4031-c1{animation-delay:4s}
.ov4031-c2{animation-delay:8s}
.ov4031-c3{animation-delay:12s}
@keyframes ov4031-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4031 *{animation:none!important}.ov4031-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [1, 2, 4, 5, 9]
  return (
    <figure className="ov4031" aria-label="Present values sorted, then the gaps inside the range merged into consecutive missing ranges">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <line className="ov4031-ln" x1={20} y1={70} x2={300} y2={70} />
        {v.map((x, i) => (
          <g key={x}>
            <rect className="ov4031-b" x={24 + i * 56} y={52} width={36} height={30} rx={6} />
            <text className="ov4031-t" x={42 + i * 56} y={67}>{x}</text>
          </g>
        ))}
        <rect className="ov4031-hi ov4031-s ov4031-c1" x={24 + 56 * 2 + 36} y={44} width={14} height={46} rx={4} />
        <text className="ov4031-d ov4031-s ov4031-c1" x={180} y={36}>missing 3</text>
        <rect className="ov4031-hi ov4031-s ov4031-c2" x={24 + 56 * 3 + 36} y={44} width={40} height={46} rx={4} />
        <text className="ov4031-d ov4031-s ov4031-c2" x={232} y={36}>missing 6 to 8 merged</text>
        <text className="ov4031-cap ov4031-s ov4031-c0" x={160} y={120}>Sort the values that are present</text>
        <text className="ov4031-cap ov4031-s ov4031-c1" x={160} y={120}>Walk gaps inside the range</text>
        <text className="ov4031-cap ov4031-s ov4031-c2" x={160} y={120}>Merge consecutive missing numbers into ranges</text>
        <text className="ov4031-cap ov4031-s ov4031-c3 ov4031-e" x={160} y={160}>Goal: missing ranges in order</text>
      </svg>
      <figcaption>Sort the values that are present, then walk the gaps inside [lower, upper] and merge consecutive missing numbers into ranges.</figcaption>
    </figure>
  )
}
