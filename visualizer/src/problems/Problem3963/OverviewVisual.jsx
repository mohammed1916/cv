const CSS = `
.ov3963{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3963 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3963-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3963-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3963-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3963-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3963-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3963-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3963-s{opacity:0;animation:ov3963-w 16s infinite}
.ov3963-c0{animation-delay:0s}
.ov3963-c1{animation-delay:4s}
.ov3963-c2{animation-delay:8s}
.ov3963-c3{animation-delay:12s}
@keyframes ov3963-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3963 *{animation:none!important}.ov3963-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3963" aria-label="A grid with the top row and right column open and everything else walled, leaving a single corridor from top-left to bottom-right">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => {
          const open = r === 0 || c === 3
          return <rect key={r + '-' + c} className={open ? 'ov3963-hi' : 'ov3963-b'} x={70 + c * 40} y={14 + r * 36} width={34} height={30} rx={4} />
        }))}
        <text className="ov3963-d ov3963-s ov3963-c1" x={160} y={172}>top row and right column stay open</text>
        <text className="ov3963-cap ov3963-s ov3963-c0" x={160} y={150}>Only one right-and-down route should exist</text>
        <text className="ov3963-cap ov3963-s ov3963-c1" x={160} y={150}>Open the top row and the right column</text>
        <text className="ov3963-cap ov3963-s ov3963-c2" x={160} y={150}>Wall off every other cell</text>
        <text className="ov3963-cap ov3963-s ov3963-c3 ov3963-e" x={160} y={150}>Goal: exactly one path from top-left to bottom-right</text>
      </svg>
      <figcaption>Build a grid whose only right-and-down route from the top-left to the bottom-right is a single corridor. Open the top row and right column and wall off everything else.</figcaption>
    </figure>
  )
}
