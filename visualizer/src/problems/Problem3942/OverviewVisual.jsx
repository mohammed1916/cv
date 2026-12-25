const CSS = `
.ov3942{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3942 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3942-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3942-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3942-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3942-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3942-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3942-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3942-s{opacity:0;animation:ov3942-w 16s infinite}
.ov3942-c0{animation-delay:0s}
.ov3942-c1{animation-delay:4s}
.ov3942-c2{animation-delay:8s}
.ov3942-c3{animation-delay:12s}
@keyframes ov3942-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3942 *{animation:none!important}.ov3942-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3942" aria-label="Breadth-first search over arrangements reached by reversing the whole array or rotating it, until sorted order appears">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3942-b" x={20} y={24} width={100} height={34} rx={8} />
        <text className="ov3942-t" x={70} y={41}>start 3 1 2</text>
        <rect className="ov3942-b" x={150} y={24} width={70} height={34} rx={8} />
        <text className="ov3942-t" x={185} y={41}>reverse</text>
        <rect className="ov3942-b" x={230} y={24} width={70} height={34} rx={8} />
        <text className="ov3942-t" x={265} y={41}>rotate</text>
        <path className="ov3942-hi ov3942-s ov3942-c1" d="M120 41 L 150 41 M220 41 L 230 41" strokeWidth={2} fill="none" />
        <rect className="ov3942-hi ov3942-s ov3942-c2" x={100} y={92} width={120} height={34} rx={8} />
        <text className="ov3942-t ov3942-s ov3942-c2" x={160} y={109}>1 2 3 reached at depth 2</text>
        <text className="ov3942-cap ov3942-s ov3942-c0" x={160} y={150}>Level 0: the starting arrangement</text>
        <text className="ov3942-cap ov3942-s ov3942-c1" x={160} y={150}>Each level applies reverse or rotate once</text>
        <text className="ov3942-cap ov3942-s ov3942-c2" x={160} y={150}>First time sorted appears: that depth</text>
        <text className="ov3942-cap ov3942-s ov3942-c3 ov3942-e" x={160} y={172}>Goal: fewest operations to sort the permutation</text>
      </svg>
      <figcaption>Search arrangements reachable by reversing the whole array or rotating it left. The first time sorted order appears, its depth is the answer.</figcaption>
    </figure>
  )
}
