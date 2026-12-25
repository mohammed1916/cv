const CSS = `
.ov4026{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4026 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4026-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4026-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4026-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4026-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4026-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4026-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4026-s{opacity:0;animation:ov4026-w 16s infinite}
.ov4026-c0{animation-delay:0s}
.ov4026-c1{animation-delay:4s}
.ov4026-c2{animation-delay:8s}
.ov4026-c3{animation-delay:12s}
@keyframes ov4026-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4026 *{animation:none!important}.ov4026-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const row = ['W', '.', '.', '.', 'W', '.', 'W']
  return (
    <figure className="ov4026" aria-label="Workers placed as early as possible from the left and as late as possible from the right, with the widest valid gap found">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {row.map((x, i) => (
          <g key={i}>
            <rect className={x === 'W' ? 'ov4026-hi' : 'ov4026-b'} x={22 + i * 42} y={44} width={36} height={34} rx={6} />
            <text className="ov4026-t" x={40 + i * 42} y={61}>{x}</text>
          </g>
        ))}
        <path className="ov4026-ln ov4026-s ov4026-c1" d="M40 92 L 40 104 L 124 104 L 124 92" fill="none" />
        <text className="ov4026-d ov4026-s ov4026-c1" x={82} y={120}>left-most placement</text>
        <path className="ov4026-ln ov4026-s ov4026-c2" d="M190 92 L 190 104 L 274 104 L 274 92" fill="none" />
        <text className="ov4026-d ov4026-s ov4026-c2" x={232} y={120}>right-most placement</text>
        <text className="ov4026-cap ov4026-s ov4026-c0" x={160} y={156}>Place workers early from the left</text>
        <text className="ov4026-cap ov4026-s ov4026-c1" x={160} y={156}>Place workers late from the right</text>
        <text className="ov4026-cap ov4026-s ov4026-c2" x={160} y={156}>Widest gap between consecutive workers</text>
        <text className="ov4026-cap ov4026-s ov4026-c3 ov4026-e" x={160} y={176}>Goal: the maximum valid gap</text>
      </svg>
      <figcaption>Place each worker as early as possible from the left and as late as possible from the right; the widest valid pair of consecutive workers gives the answer.</figcaption>
    </figure>
  )
}
