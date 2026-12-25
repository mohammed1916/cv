const CSS = `
.ov3881{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3881 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3881-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3881-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3881-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3881-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3881-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3881-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3881-s{opacity:0;animation:ov3881-w 16s infinite}
.ov3881-c0{animation-delay:0s}
.ov3881-c1{animation-delay:4s}
.ov3881-c2{animation-delay:8s}
.ov3881-c3{animation-delay:12s}
@keyframes ov3881-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3881 *{animation:none!important}.ov3881-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3881" aria-label="A line of people each facing left or right, with one chosen person counting who they can see">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 170" role="img" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <circle className="ov3881-b" cx={50 + i * 55} cy={55} r={16} />
            <text className="ov3881-t" x={50 + i * 55} y={55}>{i}</text>
          </g>
        ))}
        <rect className="ov3881-hi ov3881-s ov3881-c0" x={106} y={33} width={32} height={44} rx={16} />
        <path className="ov3881-ln ov3881-s ov3881-c1" d="M100 86 L 56 86 M 112 86 L 160 86" />
        <text className="ov3881-t ov3881-s ov3881-c1" x={80} y={100}>left: 1</text>
        <text className="ov3881-t ov3881-s ov3881-c1" x={140} y={100}>right: 2</text>
        <text className="ov3881-t ov3881-s ov3881-c2" x={160} y={124}>1 + 2 = 3 visible: the k target fixes the sides</text>
        <text className="ov3881-t ov3881-s ov3881-c3 ov3881-e" x={160} y={124}>Goal: count direction choices giving exactly k visible</text>
        <text className="ov3881-cap ov3881-s ov3881-c0" x={160} y={148}>Choose the person in the middle of the line</text>
        <text className="ov3881-d" x={160} y={164}>Each side contributes a count; the answer doubles the symmetric pattern</text>
      </svg>
      <figcaption>Count direction choices for a line of people so that a chosen position sees exactly k others.</figcaption>
    </figure>
  )
}
