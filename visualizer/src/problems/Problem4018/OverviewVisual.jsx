const CSS = `
.ov4018{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4018 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4018-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4018-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4018-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4018-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4018-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4018-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4018-s{opacity:0;animation:ov4018-w 16s infinite}
.ov4018-c0{animation-delay:0s}
.ov4018-c1{animation-delay:4s}
.ov4018-c2{animation-delay:8s}
.ov4018-c3{animation-delay:12s}
@keyframes ov4018-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4018 *{animation:none!important}.ov4018-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4018" aria-label="Interaction cost charged once per same-group pair an edge separates, found by counting group sizes below each node">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <path className="ov4018-ln" d="M160 26 L100 76 M160 26 L220 76 M100 76 L70 126 M100 76 L130 126" />
        <circle className="ov4018-b" cx={160} cy={26} r={14} /><text className="ov4018-t" x={160} y={26}>0</text>
        <circle className="ov4018-b" cx={100} cy={76} r={14} /><text className="ov4018-t" x={100} y={76}>1</text>
        <circle className="ov4018-b" cx={220} cy={76} r={14} /><text className="ov4018-t" x={220} y={76}>2</text>
        <circle className="ov4018-b" cx={70} cy={126} r={14} /><text className="ov4018-t" x={70} y={126}>3</text>
        <circle className="ov4018-b" cx={130} cy={126} r={14} /><text className="ov4018-t" x={130} y={126}>4</text>
        <path className="ov4018-hi ov4018-s ov4018-c1" d="M100 76 L 100 62" strokeWidth={3} fill="none" />
        <text className="ov4018-d ov4018-s ov4018-c1" x={250} y={100}>edge 1-0 splits group sizes</text>
        <text className="ov4018-d ov4018-s ov4018-c2" x={160} y={164}>each edge charged for same-group pairs it separates</text>
        <text className="ov4018-cap ov4018-s ov4018-c0" x={160} y={178}>Tree of groups; edges are the cuts</text>
        <text className="ov4018-cap ov4018-s ov4018-c3 ov4018-e" x={160} y={178}>Goal: total charge over all edges</text>
      </svg>
      <figcaption>Each tree edge is charged once for every same-group pair it separates; counting group sizes below each node adds those charges up.</figcaption>
    </figure>
  )
}
