const CSS = `
.ov4015{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4015 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4015-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4015-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4015-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4015-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4015-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4015-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4015-s{opacity:0;animation:ov4015-w 16s infinite}
.ov4015-c0{animation-delay:0s}
.ov4015-c1{animation-delay:4s}
.ov4015-c2{animation-delay:8s}
.ov4015-c3{animation-delay:12s}
@keyframes ov4015-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4015 *{animation:none!important}.ov4015-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4015" aria-label="A tree with depths from the root, each node weighted by how many levels lie at or below its depth">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <path className="ov4015-ln" d="M160 30 L100 80 M160 30 L220 80 M100 80 L100 130" />
        <circle className="ov4015-b" cx={160} cy={30} r={15} /><text className="ov4015-t" x={160} y={30}>r</text>
        <circle className="ov4015-b" cx={100} cy={80} r={15} /><text className="ov4015-t" x={100} y={80}>a</text>
        <circle className="ov4015-b" cx={220} cy={80} r={15} /><text className="ov4015-t" x={220} y={80}>b</text>
        <circle className="ov4015-b" cx={100} cy={130} r={15} /><text className="ov4015-t" x={100} y={130}>c</text>
        <text className="ov4015-d ov4015-s ov4015-c0" x={190} y={30}>depth 0</text>
        <text className="ov4015-d ov4015-s ov4015-c1" x={130} y={80}>a has depth 1</text>
        <text className="ov4015-d ov4015-s ov4015-c2" x={140} y={130}>c has depth 2</text>
        <text className="ov4015-cap ov4015-s ov4015-c0" x={160} y={166}>Find each node's depth from the root</text>
        <text className="ov4015-cap ov4015-s ov4015-c1" x={160} y={166}>Weight each node by the levels at or below it</text>
        <text className="ov4015-cap ov4015-s ov4015-c2" x={160} y={166}>Sum the weighted values</text>
        <text className="ov4015-cap ov4015-s ov4015-c3 ov4015-e" x={160} y={180}>Goal: total weighted sum of the tree</text>
      </svg>
      <figcaption>Find each node's depth from the root, then weight it by how many levels lie at or below its depth.</figcaption>
    </figure>
  )
}
