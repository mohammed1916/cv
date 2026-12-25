const CSS = `
.ov3887{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3887 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3887-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3887-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3887-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3887-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3887-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3887-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3887-s{opacity:0;animation:ov3887-w 16s infinite}
.ov3887-c0{animation-delay:0s}
.ov3887-c1{animation-delay:4s}
.ov3887-c2{animation-delay:8s}
.ov3887-c3{animation-delay:12s}
@keyframes ov3887-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3887 *{animation:none!important}.ov3887-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3887" aria-label="Triangle of nodes where edges are added one by one; an edge closing an odd cycle is rejected">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <circle className="ov3887-b" cx={160} cy={36} r={16} /><text className="ov3887-t" x={160} y={36}>a</text>
        <circle className="ov3887-b" cx={90} cy={110} r={16} /><text className="ov3887-t" x={90} y={110}>b</text>
        <circle className="ov3887-b" cx={230} cy={110} r={16} /><text className="ov3887-t" x={230} y={110}>c</text>
        <path className="ov3887-hi ov3887-s ov3887-c0" d="M160 36 L90 110" fill="none" strokeWidth={3} />
        <path className="ov3887-hi ov3887-s ov3887-c1" d="M90 110 L230 110" fill="none" strokeWidth={3} />
        <path className="ov3887-ln ov3887-s ov3887-c2" d="M230 110 L160 36" strokeWidth={3} stroke="var(--text-dim)" strokeDasharray="4 3" />
        <text className="ov3887-d ov3887-s ov3887-c0" x={110} y={68}>weight 1</text>
        <text className="ov3887-d ov3887-s ov3887-c1" x={160} y={128}>weight 0</text>
        <text className="ov3887-d ov3887-s ov3887-c2" x={206} y={60}>weight 0: cycle sum is 1</text>
        <text className="ov3887-cap ov3887-s ov3887-c0" x={160} y={160}>Add a-b with weight 1: kept</text>
        <text className="ov3887-cap ov3887-s ov3887-c1" x={160} y={160}>Add b-c with weight 0: kept</text>
        <text className="ov3887-cap ov3887-s ov3887-c2" x={160} y={160}>Close c-a: odd cycle sum, rejected</text>
        <text className="ov3887-cap ov3887-s ov3887-c3 ov3887-e" x={160} y={160}>Goal: keep only edges that leave every cycle even</text>
      </svg>
      <figcaption>Add 0 or 1 weighted edges one by one, keeping an edge only when every cycle still has an even weight sum.</figcaption>
    </figure>
  )
}
