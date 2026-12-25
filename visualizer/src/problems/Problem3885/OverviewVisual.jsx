const CSS = `
.ov3885{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3885 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3885-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3885-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3885-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3885-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3885-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3885-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3885-s{opacity:0;animation:ov3885-w 16s infinite}
.ov3885-c0{animation-delay:0s}
.ov3885-c1{animation-delay:4s}
.ov3885-c2{animation-delay:8s}
.ov3885-c3{animation-delay:12s}
@keyframes ov3885-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3885 *{animation:none!important}.ov3885-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const events = [['e7', 4], ['e2', 9], ['e5', 9]]
  return (
    <figure className="ov3885" aria-label="Active events as id and priority chips; a poll removes the highest priority, ties to the smaller id">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {events.map(([id, p], i) => (
          <g key={id}>
            <rect className="ov3885-b" x={40 + i * 90} y={40} width={76} height={42} rx={9} />
            <text className="ov3885-t" x={78 + i * 90} y={54}>{id}</text>
            <text className="ov3885-d" x={78 + i * 90} y={72}>{'priority ' + p}</text>
          </g>
        ))}
        <g className="ov3885-s ov3885-c0"><rect className="ov3885-hi" x={40} y={40} width={76} height={42} rx={9} /><text className="ov3885-d" x={78} y={100}>change e7 priority to 9</text></g>
        <g className="ov3885-s ov3885-c1"><rect className="ov3885-hi" x={130} y={40} width={76} height={42} rx={9} /><rect className="ov3885-hi" x={220} y={40} width={76} height={42} rx={9} /><text className="ov3885-d" x={160} y={100}>two priority 9 events tie</text></g>
        <g className="ov3885-s ov3885-c2"><path className="ov3885-ln" d="M40 40 L116 82 M116 40 L40 82" /><text className="ov3885-d" x={78} y={100}>smaller id e2 removed on poll</text></g>
        <text className="ov3885-cap ov3885-s ov3885-c0" x={160} y={134}>Update: one active event's priority changes</text>
        <text className="ov3885-cap ov3885-s ov3885-c1" x={160} y={134}>Poll: scan active events for the highest priority</text>
        <text className="ov3885-cap ov3885-s ov3885-c2" x={160} y={134}>Ties go to the smaller id, then it is removed</text>
        <text className="ov3885-cap ov3885-s ov3885-c3 ov3885-e" x={160} y={134}>Goal: the removed id for each poll, in order</text>
      </svg>
      <figcaption>Keep active events by id and priority; each poll removes the highest one, breaking ties by the smaller id.</figcaption>
    </figure>
  )
}
