const CSS = `
.ov3977{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3977 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3977-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3977-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3977-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3977-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3977-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3977-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3977-s{opacity:0;animation:ov3977-w 16s infinite}
.ov3977-c0{animation-delay:0s}
.ov3977-c1{animation-delay:4s}
.ov3977-c2{animation-delay:8s}
.ov3977-c3{animation-delay:12s}
@keyframes ov3977-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3977 *{animation:none!important}.ov3977-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3977" aria-label="Directed travel drains power at each departure, tracking time and remaining power together">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <circle className="ov3977-b" cx={50} cy={90} r={18} /><text className="ov3977-t" x={50} y={90}>S</text>
        <circle className="ov3977-b" cx={160} cy={50} r={18} /><text className="ov3977-t" x={160} y={50}>M</text>
        <circle className="ov3977-b" cx={270} cy={90} r={18} /><text className="ov3977-t" x={270} y={90}>T</text>
        <path className="ov3977-hi ov3977-s ov3977-c1" d="M68 84 L142 56" fill="none" strokeWidth={3} />
        <text className="ov3977-d ov3977-s ov3977-c1" x={96} y={58}>leave S: power 10 to 7, time 2</text>
        <path className="ov3977-hi ov3977-s ov3977-c2" d="M178 56 L252 84" fill="none" strokeWidth={3} />
        <text className="ov3977-d ov3977-s ov3977-c2" x={226} y={130}>leave M: power 7 to 4, time 5</text>
        <text className="ov3977-cap ov3977-s ov3977-c0" x={160} y={160}>Start at S with full power</text>
        <text className="ov3977-cap ov3977-s ov3977-c1" x={160} y={160}>Each departure drains power from where you leave</text>
        <text className="ov3977-cap ov3977-s ov3977-c2" x={160} y={160}>Keep the fastest arrival with the most power</text>
        <text className="ov3977-cap ov3977-s ov3977-c3 ov3977-e" x={160} y={178}>Goal: earliest arrival at T with its power left</text>
      </svg>
      <figcaption>Travel along directed edges. Each departure drains power from the vertex you leave, so track time and remaining power together and report the fastest arrival with the most power left.</figcaption>
    </figure>
  )
}
