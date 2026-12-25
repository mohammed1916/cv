const CSS = `
.ov3875{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3875 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3875-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3875-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3875-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3875-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3875-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3875-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3875-s{opacity:0;animation:ov3875-w 16s infinite}
.ov3875-c0{animation-delay:0s}
.ov3875-c1{animation-delay:4s}
.ov3875-c2{animation-delay:8s}
.ov3875-c3{animation-delay:12s}
@keyframes ov3875-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3875 *{animation:none!important}.ov3875-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3875" aria-label="Four values, each either kept or reduced by another value from the list, until all share one parity">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 170" role="img" aria-hidden="true">
        {[3, 6, 5, 8].map((v, i) => (
          <g key={i}>
            <rect className="ov3875-b" x={40 + i * 66} y={36} width={48} height={36} rx={7} />
            <text className="ov3875-t" x={64 + i * 66} y={55}>{v}</text>
            <text className="ov3875-d" x={64 + i * 66} y={84}>{v % 2 ? 'odd' : 'even'}</text>
          </g>
        ))}
        <g className="ov3875-s ov3875-c1">
          <rect className="ov3875-hi" x={40} y={36} width={48} height={36} rx={7} />
          <path className="ov3875-ln" d="M64 22 L64 14" />
          <text className="ov3875-t" x={64} y={112}>3 minus a different 5 = -2</text>
          <rect className="ov3875-b" x={40} y={118} width={48} height={26} rx={7} />
          <text className="ov3875-t" x={64} y={131}>-2</text>
        </g>
        <g className="ov3875-s ov3875-c2">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} className="ov3875-hi" x={40 + i * 66} y={36} width={48} height={36} rx={7} />
          ))}
        </g>
        <text className="ov3875-cap ov3875-s ov3875-c0" x={160} y={150}>Mixed parities: 3, 6, 5, 8</text>
        <text className="ov3875-cap ov3875-s ov3875-c1" x={160} y={150}>Replace 3 with 3 minus 5 = -2 (even)</text>
        <text className="ov3875-cap ov3875-s ov3875-c2" x={160} y={150}>Every value now shares one parity</text>
        <text className="ov3875-cap ov3875-s ov3875-c3 ov3875-e" x={160} y={150}>Goal: all values end with the same parity</text>
      </svg>
      <figcaption>Each position keeps its value or takes away another value from the list; the goal is one shared parity.</figcaption>
    </figure>
  )
}
