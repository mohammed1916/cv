const CSS = `
.ov3978{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3978 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3978-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3978-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3978-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3978-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3978-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3978-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3978-s{opacity:0;animation:ov3978-w 16s infinite}
.ov3978-c0{animation-delay:0s}
.ov3978-c1{animation-delay:4s}
.ov3978-c2{animation-delay:8s}
.ov3978-c3{animation-delay:12s}
@keyframes ov3978-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3978 *{animation:none!important}.ov3978-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [4, 7, 2, 7, 9]
  return (
    <figure className="ov3978" aria-label="The centre slot of an odd-length list is checked for how often its value appears">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3978-b" x={24 + i * 56} y={46} width={44} height={36} rx={6} />
            <text className="ov3978-t" x={46 + i * 56} y={64}>{x}</text>
          </g>
        ))}
        <rect className="ov3978-hi ov3978-s ov3978-c0" x={136} y={42} width={52} height={44} rx={8} />
        <text className="ov3978-d ov3978-s ov3978-c0" x={162} y={108}>centre slot holds 2 ... index 2</text>
        <text className="ov3978-d ov3978-s ov3978-c1" x={160} y={126}>value 2 appears once in the whole list: true</text>
        <text className="ov3978-cap ov3978-s ov3978-c0" x={160} y={152}>Take the centre slot of the odd-length list</text>
        <text className="ov3978-cap ov3978-s ov3978-c1" x={160} y={152}>Count how often that value shows up</text>
        <text className="ov3978-cap ov3978-s ov3978-c2" x={160} y={152}>The answer is true only when it appears once</text>
        <text className="ov3978-cap ov3978-s ov3978-c3 ov3978-e" x={160} y={172}>Goal: is the middle value unique</text>
      </svg>
      <figcaption>Take the centre slot of an odd-length list and count how often its value appears. The answer is true only when that value shows up once.</figcaption>
    </figure>
  )
}
