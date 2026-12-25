const CSS = `
.ov4049{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4049 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4049-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4049-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4049-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4049-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4049-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4049-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4049-s{opacity:0;animation:ov4049-w 16s infinite}
.ov4049-c0{animation-delay:0s}
.ov4049-c1{animation-delay:4s}
.ov4049-c2{animation-delay:8s}
.ov4049-c3{animation-delay:12s}
@keyframes ov4049-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4049 *{animation:none!important}.ov4049-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [5, 2, 5, 5, 1, 5, 5]
  return (
    <figure className="ov4049" aria-label="Indices grouped per value; a value with three or more hits counts only when every gap between its hits is the same">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className={x === 5 ? 'ov4049-hi' : 'ov4049-b'} x={14 + i * 42} y={40} width={36} height={34} rx={6} />
            <text className="ov4049-t" x={32 + i * 42} y={57}>{x}</text>
          </g>
        ))}
        <text className="ov4049-d ov4049-s ov4049-c1" x={160} y={100}>value 5 hits at 0, 2, 3, 5, 6: gaps 2, 1, 2, 1</text>
        <text className="ov4049-d ov4049-s ov4049-c2" x={160} y={118}>gaps are not all equal: value 5 is rejected</text>
        <text className="ov4049-cap ov4049-s ov4049-c0" x={160} y={156}>Group the indices of each value</text>
        <text className="ov4049-cap ov4049-s ov4049-c1" x={160} y={156}>Check every consecutive gap in its list</text>
        <text className="ov4049-cap ov4049-s ov4049-c3 ov4049-e" x={160} y={174}>Goal: values whose hits are evenly spaced</text>
      </svg>
      <figcaption>Group the indices of each value; a value with three or more hits counts only when every consecutive gap in its list is the same.</figcaption>
    </figure>
  )
}
