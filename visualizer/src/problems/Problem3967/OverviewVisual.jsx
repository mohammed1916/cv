const CSS = `
.ov3967{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3967 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3967-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3967-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3967-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3967-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3967-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3967-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3967-s{opacity:0;animation:ov3967-w 16s infinite}
.ov3967-c0{animation-delay:0s}
.ov3967-c1{animation-delay:4s}
.ov3967-c2{animation-delay:8s}
.ov3967-c3{animation-delay:12s}
@keyframes ov3967-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3967 *{animation:none!important}.ov3967-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3967" aria-label="Each root in turn gives a tree whose finish time is computed from children, and the earliest root finish is kept">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3967-b" x={24} y={28} width={60} height={32} rx={8} />
        <rect className="ov3967-b" x={100} y={28} width={60} height={32} rx={8} />
        <rect className="ov3967-b" x={176} y={28} width={60} height={32} rx={8} />
        <text className="ov3967-t" x={54} y={44}>root 0</text>
        <text className="ov3967-t" x={130} y={44}>root 1</text>
        <text className="ov3967-t" x={206} y={44}>root 2</text>
        <text className="ov3967-d ov3967-s ov3967-c1" x={160} y={92}>root 1 gives finish 9: new best</text>
        <text className="ov3967-d ov3967-s ov3967-c2" x={160} y={110}>root 2 gives finish 11: no change</text>
        <text className="ov3967-cap ov3967-s ov3967-c0" x={160} y={150}>Try each node as the root</text>
        <text className="ov3967-cap ov3967-s ov3967-c1" x={160} y={150}>Finish time comes from the children, bottom-up</text>
        <text className="ov3967-cap ov3967-s ov3967-c2" x={160} y={150}>Keep the earliest finish found</text>
        <text className="ov3967-cap ov3967-s ov3967-c3 ov3967-e" x={160} y={172}>Goal: the earliest possible finish time</text>
      </svg>
      <figcaption>Each task in a tree finishes from its children's earliest and latest finish times; try every root and keep the earliest finish.</figcaption>
    </figure>
  )
}
