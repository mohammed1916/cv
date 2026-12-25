const CSS = `
.ov4027{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4027 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4027-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4027-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4027-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4027-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4027-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4027-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4027-s{opacity:0;animation:ov4027-w 16s infinite}
.ov4027-c0{animation-delay:0s}
.ov4027-c1{animation-delay:4s}
.ov4027-c2{animation-delay:8s}
.ov4027-c3{animation-delay:12s}
@keyframes ov4027-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4027 *{animation:none!important}.ov4027-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4027" aria-label="Earliest served times tracked for each set of served requests and each last stop, counting a request once the elevator is on its floor">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2, 3].map((f) => (
          <g key={f}>
            <rect className="ov4027-b" x={40} y={24 + f * 30} width={64} height={22} rx={5} />
            <text className="ov4027-d" x={72} y={38 + f * 30}>{'floor ' + f}</text>
          </g>
        ))}
        <rect className="ov4027-hi ov4027-s ov4027-c1" x={40} y={84} width={64} height={22} rx={5} />
        <text className="ov4027-d ov4027-s ov4027-c1" x={200} y={96}>request at floor 2 at time 5: counted</text>
        <text className="ov4027-d ov4027-s ov4027-c2" x={200} y={130}>earlier arrival than its time: not counted</text>
        <text className="ov4027-cap ov4027-s ov4027-c0" x={160} y={160}>Track the earliest time for each served set</text>
        <text className="ov4027-cap ov4027-s ov4027-c1" x={160} y={160}>Count a request once the elevator is on its floor</text>
        <text className="ov4027-cap ov4027-s ov4027-c2" x={160} y={160}>Keep the minimum time for each state</text>
        <text className="ov4027-cap ov4027-s ov4027-c3 ov4027-e" x={160} y={176}>Goal: earliest finish for all requests</text>
      </svg>
      <figcaption>Track the earliest time for each set of served requests and each last stop; a request counts only once the elevator is on its floor at or after arrival.</figcaption>
    </figure>
  )
}
