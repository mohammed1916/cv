const CSS = `
.ov3954{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3954 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3954-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3954-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3954-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3954-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3954-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3954-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3954-s{opacity:0;animation:ov3954-w 16s infinite}
.ov3954-c0{animation-delay:0s}
.ov3954-c1{animation-delay:4s}
.ov3954-c2{animation-delay:8s}
.ov3954-c3{animation-delay:12s}
@keyframes ov3954-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3954 *{animation:none!important}.ov3954-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3954" aria-label="Only numbers within k of n are scanned, and those with no shared set bit with n are added">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <text className="ov3954-t" x={160} y={26}>n = 5 (binary 101)</text>
        {[3, 4, 5, 6, 7].map((x, i) => (
          <g key={x}>
            <rect className="ov3954-b" x={34 + i * 56} y={50} width={44} height={36} rx={6} />
            <text className="ov3954-t" x={56 + i * 56} y={68}>{x}</text>
            <text className="ov3954-d" x={56 + i * 56} y={100}>{x.toString(2)}</text>
          </g>
        ))}
        <rect className="ov3954-hi ov3954-s ov3954-c1" x={30} y={46} width={232} height={44} rx={8} />
        <rect className="ov3954-hi ov3954-s ov3954-c2" x={34} y={50} width={44} height={36} rx={6} />
        <text className="ov3954-d ov3954-s ov3954-c2" x={56} y={124}>3 shares a set bit with 5: not compatible</text>
        <text className="ov3954-cap ov3954-s ov3954-c0" x={160} y={150}>Only values within k of n can qualify</text>
        <text className="ov3954-cap ov3954-s ov3954-c1" x={160} y={150}>Scan that window of candidates</text>
        <text className="ov3954-cap ov3954-s ov3954-c2" x={160} y={150}>Add those with no shared set bit</text>
        <text className="ov3954-cap ov3954-s ov3954-c3 ov3954-e" x={160} y={172}>Goal: sum of the compatible numbers</text>
      </svg>
      <figcaption>Only numbers within k of n can be compatible, so scan that window and add the ones with no shared set bit with n.</figcaption>
    </figure>
  )
}
