const CSS = `
.ov3894{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3894 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3894-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3894-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3894-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3894-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3894-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3894-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3894-s{opacity:0;animation:ov3894-w 16s infinite}
.ov3894-c0{animation-delay:0s}
.ov3894-c1{animation-delay:4s}
.ov3894-c2{animation-delay:8s}
.ov3894-c3{animation-delay:12s}
@keyframes ov3894-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3894 *{animation:none!important}.ov3894-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const lamps = [['Red', 'var(--text-dim)'], ['Yellow', 'var(--text-dim)'], ['Green', 'var(--text-dim)']]
  return (
    <figure className="ov3894" aria-label="Timer boundaries checked in order, lighting the first matching signal colour">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {lamps.map(([name], i) => (
          <g key={name}>
            <circle className="ov3894-b" cx={80 + i * 80} cy={60} r={24} />
            <text className="ov3894-t" x={80 + i * 80} y={100}>{name}</text>
          </g>
        ))}
        <circle className="ov3894-hi ov3894-s ov3894-c1" cx={80} cy={60} r={24} />
        <circle className="ov3894-hi ov3894-s ov3894-c2" cx={160} cy={60} r={24} />
        <circle className="ov3894-hi ov3894-s ov3894-c3" cx={240} cy={60} r={24} />
        <text className="ov3894-cap ov3894-s ov3894-c0" x={160} y={134}>Timer 12: check the first boundary rule</text>
        <text className="ov3894-cap ov3894-s ov3894-c1" x={160} y={134}>Rule true: red lights, later rules skipped</text>
        <text className="ov3894-cap ov3894-s ov3894-c2" x={160} y={134}>Otherwise test the next colour range</text>
        <text className="ov3894-cap ov3894-s ov3894-c3 ov3894-e" x={160} y={134}>Goal: the one matching colour, or Invalid</text>
        <text className="ov3894-d" x={160} y={160}>Boundaries are inclusive; a timer outside all ranges is Invalid</text>
      </svg>
      <figcaption>Evaluate exact timer boundaries and illuminate the matching traffic signal, or return Invalid.</figcaption>
    </figure>
  )
}
