const CSS = `
.ov3951{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3951 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3951-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3951-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3951-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3951-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3951-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3951-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3951-s{opacity:0;animation:ov3951-w 16s infinite}
.ov3951-c0{animation-delay:0s}
.ov3951-c1{animation-delay:4s}
.ov3951-c2{animation-delay:8s}
.ov3951-c3{animation-delay:12s}
@keyframes ov3951-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3951 *{animation:none!important}.ov3951-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3951" aria-label="Requested time intervals merged so each covered time unit is charged once with its needed bulb count">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <line className="ov3951-ln" x1={20} y1={96} x2={300} y2={96} />
        <rect className="ov3951-b" x={40} y={60} width={80} height={24} rx={6} />
        <rect className="ov3951-b" x={100} y={60} width={80} height={24} rx={6} />
        <rect className="ov3951-b" x={190} y={60} width={70} height={24} rx={6} />
        <rect className="ov3951-hi ov3951-s ov3951-c1" x={40} y={60} width={140} height={24} rx={6} />
        <text className="ov3951-d ov3951-s ov3951-c1" x={110} y={50}>touching intervals merge into one block</text>
        <rect className="ov3951-hi ov3951-s ov3951-c2" x={190} y={60} width={70} height={24} rx={6} />
        <text className="ov3951-d ov3951-s ov3951-c2" x={225} y={112}>charge each merged time once</text>
        <text className="ov3951-cap ov3951-s ov3951-c0" x={160} y={150}>Requested intervals may overlap or touch</text>
        <text className="ov3951-cap ov3951-s ov3951-c1" x={160} y={150}>Merge them into blocks of covered time</text>
        <text className="ov3951-cap ov3951-s ov3951-c2" x={160} y={150}>Charge each distinct covered time once</text>
        <text className="ov3951-cap ov3951-s ov3951-c3 ov3951-e" x={160} y={172}>Goal: the minimum energy for all requests</text>
      </svg>
      <figcaption>Each active bulb lights itself and its neighbours. Every covered time unit needs enough active bulbs, so merge the requested intervals and charge that cost once per distinct time.</figcaption>
    </figure>
  )
}
