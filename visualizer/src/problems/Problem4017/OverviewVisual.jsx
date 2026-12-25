const CSS = `
.ov4017{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4017 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4017-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4017-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4017-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4017-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4017-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4017-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4017-s{opacity:0;animation:ov4017-w 16s infinite}
.ov4017-c0{animation-delay:0s}
.ov4017-c1{animation-delay:4s}
.ov4017-c2{animation-delay:8s}
.ov4017-c3{animation-delay:12s}
@keyframes ov4017-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4017 *{animation:none!important}.ov4017-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [1, 3, 2, 5, 4]
  return (
    <figure className="ov4017" aria-label="A peak flag per position, updated after each change, with a query sweep counting subarrays that reach the nearest peak">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov4017-b" x={22 + i * 56} y={50 + (5 - x) * 4} width={44} height={130 - (50 + (5 - x) * 4)} />
            <text className="ov4017-t" x={44 + i * 56} y={40}>{x}</text>
          </g>
        ))}
        <rect className="ov4017-hi ov4017-s ov4017-c1" x={22 + 3 * 56} y={40} width={44} height={20} rx={6} />
        <path className="ov4017-hi ov4017-s ov4017-c2" d="M250 22 L 190 22" strokeWidth={2} fill="none" />
        <text className="ov4017-d ov4017-s ov4017-c2" x={220} y={16}>sweep left from the right end</text>
        <text className="ov4017-cap ov4017-s ov4017-c0" x={160} y={160}>Each position has a peak flag</text>
        <text className="ov4017-cap ov4017-s ov4017-c1" x={160} y={160}>Point change: update the flags nearby</text>
        <text className="ov4017-cap ov4017-s ov4017-c2" x={160} y={160}>Query sweeps from the right to the nearest peak</text>
        <text className="ov4017-cap ov4017-s ov4017-c3 ov4017-e" x={160} y={176}>Goal: count subarrays reaching a peak</text>
      </svg>
      <figcaption>Keep a peak flag per position, updated after each point change. A range query sweeps left from its right end, tracking the nearest peak to the right, and counts every subarray that reaches it.</figcaption>
    </figure>
  )
}
