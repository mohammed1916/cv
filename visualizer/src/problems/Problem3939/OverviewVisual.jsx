const CSS = `
.ov3939{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3939 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3939-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3939-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3939-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3939-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3939-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3939-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3939-s{opacity:0;animation:ov3939-w 16s infinite}
.ov3939-c0{animation-delay:0s}
.ov3939-c1{animation-delay:4s}
.ov3939-c2{animation-delay:8s}
.ov3939-c3{animation-delay:12s}
@keyframes ov3939-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3939 *{animation:none!important}.ov3939-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3939" aria-label="A rooted tree processed bottom up, keeping counts of subsets by sum modulo k with and without each node">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <path className="ov3939-ln" d="M160 30 L90 80 M160 30 L230 80 M90 80 L60 130" />
        <circle className="ov3939-b" cx={160} cy={30} r={16} /><text className="ov3939-t" x={160} y={30}>R</text>
        <circle className="ov3939-b" cx={90} cy={80} r={16} /><text className="ov3939-t" x={90} y={80}>A</text>
        <circle className="ov3939-b" cx={230} cy={80} r={16} /><text className="ov3939-t" x={230} y={80}>B</text>
        <circle className="ov3939-b" cx={60} cy={130} r={16} /><text className="ov3939-t" x={60} y={130}>C</text>
        <rect className="ov3939-hi ov3939-s ov3939-c0" x={42} y={116} width={36} height={28} rx={6} />
        <text className="ov3939-d ov3939-s ov3939-c1" x={130} y={130}>C first: two states, picked and not picked</text>
        <text className="ov3939-d ov3939-s ov3939-c2" x={180} y={62}>parent may pick a node only if its child is not picked</text>
        <text className="ov3939-cap ov3939-s ov3939-c0" x={160} y={168}>Leaves start with their own two states</text>
        <text className="ov3939-cap ov3939-s ov3939-c1" x={160} y={168}>Combine children bottom-up, sums modulo k</text>
        <text className="ov3939-cap ov3939-s ov3939-c2" x={160} y={168}>No two picked nodes may be adjacent</text>
        <text className="ov3939-cap ov3939-s ov3939-c3 ov3939-e" x={160} y={168}>Goal: count the valid subsets modulo k</text>
      </svg>
      <figcaption>Process the tree bottom-up, tracking for each node the subset counts by sum modulo k with and without the node picked.</figcaption>
    </figure>
  )
}
