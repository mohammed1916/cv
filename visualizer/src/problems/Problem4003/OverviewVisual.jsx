const CSS = `
.ov4003{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4003 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4003-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4003-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4003-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4003-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4003-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4003-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4003-s{opacity:0;animation:ov4003-w 16s infinite}
.ov4003-c0{animation-delay:0s}
.ov4003-c1{animation-delay:4s}
.ov4003-c2{animation-delay:8s}
.ov4003-c3{animation-delay:12s}
@keyframes ov4003-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4003 *{animation:none!important}.ov4003-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4003" aria-label="Dijkstra over cell and action-parity states, where breaking the alternating direction rule costs a penalty">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <circle className="ov4003-b" cx={50} cy={90} r={18} /><text className="ov4003-t" x={50} y={90}>s</text>
        <circle className="ov4003-b" cx={160} cy={50} r={18} /><text className="ov4003-t" x={160} y={50}>p</text>
        <circle className="ov4003-b" cx={270} cy={90} r={18} /><text className="ov4003-t" x={270} y={90}>t</text>
        <path className="ov4003-hi ov4003-s ov4003-c1" d="M68 84 L142 56" fill="none" strokeWidth={3} />
        <text className="ov4003-d ov4003-s ov4003-c1" x={100} y={54}>same direction: no penalty</text>
        <path className="ov4003-hi ov4003-s ov4003-c2" d="M178 56 L252 84" fill="none" strokeWidth={3} strokeDasharray="5 3" />
        <text className="ov4003-d ov4003-s ov4003-c2" x={226} y={130}>breaking the alternation: penalty added</text>
        <text className="ov4003-cap ov4003-s ov4003-c0" x={160} y={164}>Each state is a cell plus action parity</text>
        <text className="ov4003-cap ov4003-s ov4003-c1" x={160} y={164}>Keep alternating steps cheapest</text>
        <text className="ov4003-cap ov4003-s ov4003-c2" x={160} y={164}>Broken alternation costs extra</text>
        <text className="ov4003-cap ov4003-s ov4003-c3 ov4003-e" x={160} y={178}>Goal: minimum total cost to the target</text>
      </svg>
      <figcaption>Run Dijkstra over cell and action-parity states, where breaking the alternating direction rule costs a penalty.</figcaption>
    </figure>
  )
}
