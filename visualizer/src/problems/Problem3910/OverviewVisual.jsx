const CSS = `
.ov3910{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3910 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3910-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3910-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3910-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3910-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3910-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3910-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3910-s{opacity:0;animation:ov3910-w 16s infinite}
.ov3910-c0{animation-delay:0s}
.ov3910-c1{animation-delay:4s}
.ov3910-c2{animation-delay:8s}
.ov3910-c3{animation-delay:12s}
@keyframes ov3910-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3910 *{animation:none!important}.ov3910-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3910" aria-label="Node subsets are tested for an even value sum, then for connectivity through kept edges">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <path className="ov3910-ln" d="M70 60 L160 40 L250 60 L160 130 Z M70 60 L160 130 M250 60 L160 130" />
        {[[70, 60], [160, 40], [250, 60], [160, 130]].map(([x, y], i) => (
          <circle key={i} className="ov3910-b" cx={x} cy={y} r={14} />
        ))}
        <g className="ov3910-s ov3910-c1"><circle className="ov3910-hi" cx={70} cy={60} r={14} /><circle className="ov3910-hi" cx={160} cy={40} r={14} /><circle className="ov3910-hi" cx={160} cy={130} r={14} /><path className="ov3910-hi" d="M70 60 L160 40 M70 60 L160 130" fill="none" strokeWidth={2.5} /></g>
        <text className="ov3910-d ov3910-s ov3910-c2" x={160} y={160}>sum is even: check that the chosen nodes connect</text>
        <text className="ov3910-d ov3910-s ov3910-c3" x={160} y={160}>odd sum: rejected at once</text>
        <text className="ov3910-cap ov3910-s ov3910-c0" x={160} y={178}>Pick a subset of nodes; keep only edges between them</text>
        <text className="ov3910-cap ov3910-s ov3910-c1" x={160} y={178}>Subset chosen; its value sum sets the parity</text>
      </svg>
      <figcaption>Enumerate induced node subsets, reject odd sums, and traverse retained edges to prove connectivity.</figcaption>
    </figure>
  )
}
