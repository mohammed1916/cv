const CSS = `
.ov3896{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3896 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3896-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3896-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3896-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3896-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3896-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3896-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3896-s{opacity:0;animation:ov3896-w 16s infinite}
.ov3896-c0{animation-delay:0s}
.ov3896-c1{animation-delay:4s}
.ov3896-c2{animation-delay:8s}
.ov3896-c3{animation-delay:12s}
@keyframes ov3896-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3896 *{animation:none!important}.ov3896-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3896" aria-label="Each position must hold a prime or a non-prime; the nearest allowed value costs the increments">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <line className="ov3896-ln" x1={30} y1={80} x2={290} y2={80} />
        {[4, 5, 6, 7, 8, 9].map((n, i) => (
          <g key={n}>
            <circle className="ov3896-b" cx={40 + i * 44} cy={80} r={12} />
            <text className="ov3896-t" x={40 + i * 44} y={80}>{n}</text>
          </g>
        ))}
        <path className="ov3896-hi ov3896-s ov3896-c1" d="M84 56 Q 106 36 128 56" fill="none" strokeWidth={2} />
        <text className="ov3896-d ov3896-s ov3896-c1" x={106} y={32}>4 needs a prime: 5, cost 1</text>
        <rect className="ov3896-hi ov3896-s ov3896-c2" x={142} y={62} width={24} height={36} rx={6} />
        <text className="ov3896-d ov3896-s ov3896-c2" x={154} y={112}>odd index: 6 is not prime, fine</text>
        <text className="ov3896-cap ov3896-s ov3896-c0" x={160} y={150}>Even index needs a prime, odd index needs a non-prime</text>
        <text className="ov3896-cap ov3896-s ov3896-c1" x={160} y={150}>Move to the nearest allowed value, count the steps</text>
        <text className="ov3896-cap ov3896-s ov3896-c2" x={160} y={150}>Each position takes its own cheapest choice</text>
        <text className="ov3896-cap ov3896-s ov3896-c3 ov3896-e" x={160} y={150}>Goal: total increments across all positions</text>
      </svg>
      <figcaption>Classify index requirements, choose nearest allowed values, and accumulate independently optimal increments.</figcaption>
    </figure>
  )
}
