const CSS = `
.ov4048{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4048 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4048-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4048-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4048-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4048-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4048-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4048-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4048-s{opacity:0;animation:ov4048-w 16s infinite}
.ov4048-c0{animation-delay:0s}
.ov4048-c1{animation-delay:4s}
.ov4048-c2{animation-delay:8s}
.ov4048-c3{animation-delay:12s}
@keyframes ov4048-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4048 *{animation:none!important}.ov4048-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [5, 2, 5, 5, 1]
  return (
    <figure className="ov4048" aria-label="Each value's indices gathered; a value with exactly three hits counts when its two gaps match">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className={x === 5 ? 'ov4048-hi' : 'ov4048-b'} x={22 + i * 56} y={40} width={44} height={34} rx={6} />
            <text className="ov4048-t" x={44 + i * 56} y={57}>{x}</text>
            <text className="ov4048-d" x={44 + i * 56} y={90}>{'i ' + i}</text>
          </g>
        ))}
        <text className="ov4048-d ov4048-s ov4048-c1" x={160} y={116}>value 5 at indices 0, 2, 3: gaps 2 and 1</text>
        <text className="ov4048-d ov4048-s ov4048-c2" x={160} y={132}>gaps differ: value 5 does not count</text>
        <text className="ov4048-cap ov4048-s ov4048-c0" x={160} y={160}>Gather the indices of each value</text>
        <text className="ov4048-cap ov4048-s ov4048-c1" x={160} y={160}>Exactly three hits: check the two gaps</text>
        <text className="ov4048-cap ov4048-s ov4048-c3 ov4048-e" x={160} y={176}>Goal: count values whose gaps match</text>
      </svg>
      <figcaption>Gather each value's indices; a value with exactly three hits counts when its two gaps match.</figcaption>
    </figure>
  )
}
