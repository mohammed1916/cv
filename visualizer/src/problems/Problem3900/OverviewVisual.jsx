const CSS = `
.ov3900{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3900 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3900-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3900-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3900-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3900-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3900-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3900-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3900-s{opacity:0;animation:ov3900-w 16s infinite}
.ov3900-c0{animation-delay:0s}
.ov3900-c1{animation-delay:4s}
.ov3900-c2{animation-delay:8s}
.ov3900-c3{animation-delay:12s}
@keyframes ov3900-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3900 *{animation:none!important}.ov3900-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const s = ['1', '1', '0', '1', '0', '0']
  return (
    <figure className="ov3900" aria-label="One swap in a binary string, then the longest substring with equal zeros and ones">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {s.map((ch, i) => (
          <g key={i}>
            <rect className="ov3900-b" x={34 + i * 46} y={40} width={36} height={36} rx={6} />
            <text className="ov3900-t" x={52 + i * 46} y={58}>{ch}</text>
          </g>
        ))}
        <path className="ov3900-hi ov3900-s ov3900-c1" d="M172 30 Q 200 12 218 30" fill="none" strokeWidth={2} />
        <text className="ov3900-d ov3900-s ov3900-c1" x={196} y={14}>swap one pair</text>
        <rect className="ov3900-hi ov3900-s ov3900-c2" x={34} y={34} width={184} height={48} rx={8} />
        <text className="ov3900-d ov3900-s ov3900-c2" x={126} y={100}>a window with equal 0s and 1s</text>
        <text className="ov3900-cap ov3900-s ov3900-c0" x={160} y={142}>Binary string: find a balanced window</text>
        <text className="ov3900-cap ov3900-s ov3900-c1" x={160} y={142}>Use at most one swap to rearrange the string</text>
        <text className="ov3900-cap ov3900-s ov3900-c2" x={160} y={142}>Pick the longest substring with equal counts</text>
        <text className="ov3900-cap ov3900-s ov3900-c3 ov3900-e" x={160} y={142}>Goal: the longest balanced length after the swap</text>
      </svg>
      <figcaption>Use at most one swap in a binary string, then pick the longest substring with equal zeros and ones.</figcaption>
    </figure>
  )
}
