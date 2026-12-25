const CSS = `
.ov3938{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3938 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3938-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3938-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3938-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3938-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3938-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3938-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3938-s{opacity:0;animation:ov3938-w 16s infinite}
.ov3938-c0{animation-delay:0s}
.ov3938-c1{animation-delay:4s}
.ov3938-c2{animation-delay:8s}
.ov3938-c3{animation-delay:12s}
@keyframes ov3938-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3938 *{animation:none!important}.ov3938-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const cell = (r, c) => ({ x: 40 + c * 56, y: 20 + r * 44 })
  return (
    <figure className="ov3938" aria-label="Two walkers move through a grid, one right and down and one right and up, scoring only the cells they share">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => {
          const p = cell(r, c)
          return (
            <g key={r + '-' + c}>
              <rect className="ov3938-b" x={p.x} y={p.y} width={46} height={36} rx={5} />
              <text className="ov3938-t" x={p.x + 23} y={p.y + 18}>{(r * 4 + c) % 5}</text>
            </g>
          )
        }))}
        <path className="ov3938-ln ov3938-s ov3938-c0" d="M63 38 L119 38 L119 82 L175 82" fill="none" strokeWidth={2} />
        <path className="ov3938-hi ov3938-s ov3938-c1" d="M63 126 L119 126 L119 82 L175 82" fill="none" strokeWidth={2.5} />
        <rect className="ov3938-hi ov3938-s ov3938-c2" x={96} y={60} width={46} height={36} rx={5} />
        <text className="ov3938-d ov3938-s ov3938-c2" x={160} y={150}>shared cell scores once</text>
        <text className="ov3938-cap ov3938-s ov3938-c0" x={160} y={172}>Walker one goes right and down</text>
        <text className="ov3938-cap ov3938-s ov3938-c1" x={160} y={172}>Walker two goes right and up</text>
        <text className="ov3938-cap ov3938-s ov3938-c3 ov3938-e" x={160} y={172}>Goal: score of the cells both walkers share</text>
      </svg>
      <figcaption>One walker moves right and down, the other right and up. Track both column by column and score only the cells they share.</figcaption>
    </figure>
  )
}
