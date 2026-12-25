const CSS = `
.ov3952{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3952 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3952-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3952-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3952-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3952-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3952-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3952-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3952-s{opacity:0;animation:ov3952-w 16s infinite}
.ov3952-c0{animation-delay:0s}
.ov3952-c1{animation-delay:4s}
.ov3952-c2{animation-delay:8s}
.ov3952-c3{animation-delay:12s}
@keyframes ov3952-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3952 *{animation:none!important}.ov3952-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const tok = [1, 2, 3]
  return (
    <figure className="ov3952" aria-label="Tokens either stay on their index or step one place left, counting each occupied index once">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect className="ov3952-b" x={24 + i * 56} y={50} width={44} height={36} rx={6} />
            <text className="ov3952-d" x={46 + i * 56} y={100}>{i}</text>
          </g>
        ))}
        {tok.map((x, i) => (
          <g key={x} className="ov3952-s ov3952-c0">
            <circle className="ov3952-hi" cx={46 + (i + 1) * 56} cy={68} r={11} />
            <text className="ov3952-t" x={46 + (i + 1) * 56} y={68}>{x}</text>
          </g>
        ))}
        <g className="ov3952-mv ov3952-c1" style={{ '--dx': '-56px', '--dy': '0px' }}>
          <circle className="ov3952-hi" cx={158} cy={68} r={11} />
          <text className="ov3952-t" x={158} y={68}>9</text>
        </g>
        <text className="ov3952-cap ov3952-s ov3952-c0" x={160} y={142}>Each token stays or steps one place left</text>
        <text className="ov3952-cap ov3952-s ov3952-c1" x={160} y={142}>A token steps left onto an empty index</text>
        <text className="ov3952-cap ov3952-s ov3952-c2" x={160} y={142}>Count each occupied index once</text>
        <text className="ov3952-cap ov3952-s ov3952-c3 ov3952-e" x={160} y={164}>Goal: best total of covered indices</text>
      </svg>
      <figcaption>Each token either stays put or steps one place left. Count every occupied index once and keep the best total with a two-state scan.</figcaption>
    </figure>
  )
}
