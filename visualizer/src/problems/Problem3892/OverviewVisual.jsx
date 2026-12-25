const CSS = `
.ov3892{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3892 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3892-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3892-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3892-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3892-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3892-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3892-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3892-s{opacity:0;animation:ov3892-w 16s infinite}
.ov3892-c0{animation-delay:0s}
.ov3892-c1{animation-delay:4s}
.ov3892-c2{animation-delay:8s}
.ov3892-c3{animation-delay:12s}
@keyframes ov3892-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3892 *{animation:none!important}.ov3892-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const pts = [[160, 30], [240, 60], [260, 130], [180, 160], [100, 150], [60, 80]]
  const vals = [2, 5, 1, 3, 0, 4]
  return (
    <figure className="ov3892" aria-label="A ring of values where bumps create local maxima until the required peak count is reached">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 185" role="img" aria-hidden="true">
        <circle cx={160} cy={92} r={70} fill="none" stroke="var(--border)" strokeWidth={1.5} />
        {pts.map(([x, y], i) => (
          <g key={i}>
            <circle className="ov3892-b" cx={x} cy={y} r={15} />
            <text className="ov3892-t" x={x} y={y}>{vals[i]}</text>
          </g>
        ))}
        <circle className="ov3892-hi ov3892-s ov3892-c1" cx={pts[4][0]} cy={pts[4][1]} r={19} />
        <text className="ov3892-d ov3892-s ov3892-c1" x={100} y={120}>bump 0 to 2</text>
        <g className="ov3892-s ov3892-c2"><circle className="ov3892-hi" cx={pts[1][0]} cy={pts[1][1]} r={19} /><circle className="ov3892-hi" cx={pts[5][0]} cy={pts[5][1]} r={19} /></g>
        <text className="ov3892-cap ov3892-s ov3892-c0" x={160} y={180}>Ring of values; a peak is larger than both neighbours</text>
        <text className="ov3892-cap ov3892-s ov3892-c1" x={160} y={180}>Bump a low value upward to create a new peak</text>
        <text className="ov3892-cap ov3892-s ov3892-c2" x={160} y={180}>Peaks sit at the highlighted spots</text>
        <text className="ov3892-cap ov3892-s ov3892-c3 ov3892-e" x={160} y={180}>Goal: the fewest bumps that reach the needed peak count</text>
      </svg>
      <figcaption>On a ring of values, bump entries upward until a chosen count of local maxima exists, spending as few bumps as possible.</figcaption>
    </figure>
  )
}
