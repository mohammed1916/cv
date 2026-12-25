const CSS = `
.ov4001{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4001 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4001-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4001-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4001-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4001-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4001-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4001-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4001-s{opacity:0;animation:ov4001-w 16s infinite}
.ov4001-c0{animation-delay:0s}
.ov4001-c1{animation-delay:4s}
.ov4001-c2{animation-delay:8s}
.ov4001-c3{animation-delay:12s}
@keyframes ov4001-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4001 *{animation:none!important}.ov4001-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const a = [1, 4, 6]
  const b = [2, 5]
  return (
    <figure className="ov4001" aria-label="Two timestamped series merged with two pointers, each missing value borrowed from the next later timestamp">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <text className="ov4001-d" x={36} y={30}>series A</text>
        {a.map((x, i) => (<g key={'a' + i}><rect className="ov4001-b" x={40 + i * 48} y={36} width={40} height={30} rx={6} /><text className="ov4001-t" x={60 + i * 48} y={52}>{'t' + x}</text></g>))}
        <text className="ov4001-d" x={36} y={92}>series B</text>
        {b.map((x, i) => (<g key={'b' + i}><rect className="ov4001-b" x={40 + i * 48} y={98} width={40} height={30} rx={6} /><text className="ov4001-t" x={60 + i * 48} y={114}>{'t' + x}</text></g>))}
        <rect className="ov4001-hi ov4001-s ov4001-c1" x={40} y={36} width={40} height={30} rx={6} />
        <rect className="ov4001-hi ov4001-s ov4001-c2" x={88} y={98} width={40} height={30} rx={6} />
        <text className="ov4001-d ov4001-s ov4001-c2" x={160} y={150}>B at t2 is missing in A: borrowed from next later stamp</text>
        <text className="ov4001-cap ov4001-s ov4001-c0" x={160} y={172}>Two sorted timestamped series</text>
        <text className="ov4001-cap ov4001-s ov4001-c1" x={160} y={172}>Walk both with two pointers</text>
        <text className="ov4001-cap ov4001-s ov4001-c3 ov4001-e" x={160} y={172}>Goal: one merged series with values for each time</text>
      </svg>
      <figcaption>Merge two timestamped series with two pointers, borrowing each missing value from the next later timestamp.</figcaption>
    </figure>
  )
}
