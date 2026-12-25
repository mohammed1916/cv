const CSS = `
.ov3893{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3893 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3893-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3893-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3893-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3893-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3893-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3893-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3893-s{opacity:0;animation:ov3893-w 16s infinite}
.ov3893-c0{animation-delay:0s}
.ov3893-c1{animation-delay:4s}
.ov3893-c2{animation-delay:8s}
.ov3893-c3{animation-delay:12s}
@keyframes ov3893-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3893 *{animation:none!important}.ov3893-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const iv = [[0, 4], [2, 6], [5, 9], [8, 11]]
  const x = (t) => 20 + t * 26
  return (
    <figure className="ov3893" aria-label="Closed intervals on a time line; a chosen centre interval gathers every interval it touches">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {iv.map(([a, b], i) => (
          <g key={i}>
            <line className="ov3893-ln" x1={x(a)} y1={40 + i * 24} x2={x(b)} y2={40 + i * 24} strokeWidth={6} />
            <text className="ov3893-d" x={x(a)} y={30 + i * 24}>{'[' + a + ',' + b + ']'}</text>
          </g>
        ))}
        <line className="ov3893-hi ov3893-s ov3893-c0" x1={x(2)} y1={64} x2={x(6)} y2={64} strokeWidth={6} />
        <g className="ov3893-s ov3893-c1"><line className="ov3893-hi" x1={x(0)} y1={40} x2={x(4)} y2={40} strokeWidth={6} /><line className="ov3893-hi" x1={x(5)} y1={88} x2={x(9)} y2={88} strokeWidth={6} /></g>
        <text className="ov3893-cap ov3893-s ov3893-c0" x={160} y={150}>Centre [2,6] is the candidate team member</text>
        <text className="ov3893-cap ov3893-s ov3893-c1" x={160} y={150}>Intervals that touch the centre join the team</text>
        <text className="ov3893-cap ov3893-s ov3893-c2" x={160} y={150}>Try every interval as the centre, keep the best count</text>
        <text className="ov3893-cap ov3893-s ov3893-c3 ov3893-e" x={160} y={150}>Goal: the largest team around one centre</text>
        <text className="ov3893-d" x={160} y={170}>Intervals are closed, so a shared endpoint counts as overlap</text>
      </svg>
      <figcaption>Pick a centre interval and count every interval that touches it, since each member then overlaps the centre.</figcaption>
    </figure>
  )
}
