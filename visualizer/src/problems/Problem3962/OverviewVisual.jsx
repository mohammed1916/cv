const CSS = `
.ov3962{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3962 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3962-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3962-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3962-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3962-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3962-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3962-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3962-s{opacity:0;animation:ov3962-w 16s infinite}
.ov3962-c0{animation-delay:0s}
.ov3962-c1{animation-delay:4s}
.ov3962-c2{animation-delay:8s}
.ov3962-c3{animation-delay:12s}
@keyframes ov3962-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3962 *{animation:none!important}.ov3962-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [2, 9, -3, 7, 1]
  return (
    <figure className="ov3962" aria-label="A block is chosen and its weakest values traded for strong values outside while the swap still gains">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className={i >= 1 && i <= 3 ? 'ov3962-b' : 'ov3962-b'} x={22 + i * 56} y={110 - Math.max(x, 0) * 5} width={44} height={Math.max(x, 0) * 5 + 14} />
            <text className="ov3962-t" x={44 + i * 56} y={124}>{x}</text>
          </g>
        ))}
        <rect className="ov3962-hi ov3962-s ov3962-c0" x={74} y={24} width={112} height={92} rx={8} fill="none" />
        <path className="ov3962-hi ov3962-s ov3962-c1" d="M198 40 Q 230 14 254 40" fill="none" strokeWidth={2} />
        <text className="ov3962-d ov3962-s ov3962-c1" x={226} y={24}>swap weakest 1 for 9</text>
        <text className="ov3962-cap ov3962-s ov3962-c0" x={160} y={156}>Choose a contiguous block to score</text>
        <text className="ov3962-cap ov3962-s ov3962-c1" x={160} y={156}>Trade its weakest value for a stronger one outside</text>
        <text className="ov3962-cap ov3962-s ov3962-c2" x={160} y={156}>Keep trading while each swap still gains</text>
        <text className="ov3962-cap ov3962-s ov3962-c3 ov3962-e" x={160} y={176}>Goal: the best block sum after at most k swaps</text>
      </svg>
      <figcaption>Swap up to k pairs of positions, then pick a contiguous block. For each block, trade its weakest values for the strongest outside values while the trade still gains.</figcaption>
    </figure>
  )
}
