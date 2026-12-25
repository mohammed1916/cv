const CSS = `
.ov3883{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3883 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3883-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3883-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3883-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3883-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3883-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3883-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3883-s{opacity:0;animation:ov3883-w 16s infinite}
.ov3883-c0{animation-delay:0s}
.ov3883-c1{animation-delay:4s}
.ov3883-c2{animation-delay:8s}
.ov3883-c3{animation-delay:12s}
@keyframes ov3883-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3883 *{animation:none!important}.ov3883-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const ways = [1, 3, 6, 10]
  return (
    <figure className="ov3883" aria-label="A table of ways per value, where each value inherits the running total of smaller values">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {ways.map((w, v) => (
          <g key={v}>
            <rect className="ov3883-b" x={40 + v * 66} y={110 - w * 8} width={44} height={w * 8} />
            <text className="ov3883-t" x={62 + v * 66} y={124}>{'v' + v}</text>
            <text className="ov3883-d" x={62 + v * 66} y={104 - w * 8}>{w}</text>
          </g>
        ))}
        <path className="ov3883-hi ov3883-s ov3883-c1" d="M40 60 L 280 60" fill="none" strokeWidth={2} />
        <rect className="ov3883-hi ov3883-s ov3883-c2" x={40} y={30} width={44} height={80} />
        <text className="ov3883-cap ov3883-s ov3883-c0" x={160} y={152}>Position 0: each value v gets one way</text>
        <text className="ov3883-cap ov3883-s ov3883-c1" x={160} y={152}>Position 1: ways add running prefix totals</text>
        <text className="ov3883-cap ov3883-s ov3883-c2" x={160} y={152}>Each value inherits all smaller values</text>
        <text className="ov3883-cap ov3883-s ov3883-c3 ov3883-e" x={160} y={152}>Goal: final ways summed modulo 1000000007</text>
        <text className="ov3883-d" x={160} y={170}>Bars show ways per value at the current position</text>
      </svg>
      <figcaption>Walk the positions with a table of ways per value, letting each value inherit the running total of smaller values.</figcaption>
    </figure>
  )
}
