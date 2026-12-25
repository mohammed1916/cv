const CSS = `
.ov3932{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3932 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3932-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3932-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3932-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3932-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3932-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3932-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3932-s{opacity:0;animation:ov3932-w 16s infinite}
.ov3932-c0{animation-delay:0s}
.ov3932-c1{animation-delay:4s}
.ov3932-c2{animation-delay:8s}
.ov3932-c3{animation-delay:12s}
@keyframes ov3932-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3932 *{animation:none!important}.ov3932-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const pw = [1, 8, 27, 64, 125]
  return (
    <figure className="ov3932" aria-label="Powers x to the k marked on a number line; counting stops once a power passes the upper bound">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <line className="ov3932-ln" x1={20} y1={84} x2={300} y2={84} />
        {pw.map((p, i) => (
          <g key={p}>
            <circle className="ov3932-b" cx={34 + i * 62} cy={84} r={12} />
            <text className="ov3932-d" x={34 + i * 62} y={108}>{p}</text>
          </g>
        ))}
        <rect className="ov3932-hi ov3932-s ov3932-c1" x={80} y={66} width={92} height={36} rx={10} />
        <text className="ov3932-d ov3932-s ov3932-c1" x={126} y={56}>range [8, 64] holds 8, 27, 64</text>
        <text className="ov3932-d ov3932-s ov3932-c2" x={236} y={60}>125 passes the bound: stop</text>
        <text className="ov3932-cap ov3932-s ov3932-c0" x={160} y={150}>Generate x to the k for x = 1, 2, 3 ...</text>
        <text className="ov3932-cap ov3932-s ov3932-c1" x={160} y={150}>Count the powers that land inside the range</text>
        <text className="ov3932-cap ov3932-s ov3932-c2" x={160} y={150}>Stop as soon as one passes the upper bound</text>
        <text className="ov3932-cap ov3932-s ov3932-c3 ov3932-e" x={160} y={150}>Goal: count of k-th roots in the range</text>
      </svg>
      <figcaption>Count the powers x to the k that land inside the range, stopping once a power passes the upper bound.</figcaption>
    </figure>
  )
}
