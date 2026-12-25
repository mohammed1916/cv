const CSS = `
.ov3990{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3990 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3990-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3990-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3990-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3990-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3990-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3990-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3990-s{opacity:0;animation:ov3990-w 16s infinite}
.ov3990-c0{animation-delay:0s}
.ov3990-c1{animation-delay:4s}
.ov3990-c2{animation-delay:8s}
.ov3990-c3{animation-delay:12s}
@keyframes ov3990-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3990 *{animation:none!important}.ov3990-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3990" aria-label="Design a grid of free and blocked cells in which exactly k routes lead from the top-left to the bottom-right cell">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
          <rect key={r + '-' + c} className={r === 1 && c === 1 ? 'ov3990-b' : 'ov3990-hi'} x={90 + c * 46} y={14 + r * 40} width={40} height={34} rx={5} />
        )))}
        <text className="ov3990-d ov3990-s ov3990-c1" x={160} y={150}>blocked centre cell removes one route</text>
        <text className="ov3990-cap ov3990-s ov3990-c0" x={160} y={172}>Start from the top-left corner with a free grid</text>
        <text className="ov3990-cap ov3990-s ov3990-c1" x={160} y={172}>Block cells to tune the route count</text>
        <text className="ov3990-cap ov3990-s ov3990-c2" x={160} y={172}>Any grid with exactly k routes is accepted</text>
        <text className="ov3990-cap ov3990-s ov3990-c3 ov3990-e" x={160} y={172}>Goal: right and down routes equal k</text>
      </svg>
      <figcaption>Design a grid of free and blocked cells, at most 25 by 25, in which exactly k routes lead from the top-left to the bottom-right cell using only right and down moves. Any correct grid is accepted.</figcaption>
    </figure>
  )
}
