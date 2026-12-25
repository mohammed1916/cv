const CSS = `
.ov4045{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4045 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4045-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4045-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4045-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4045-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4045-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4045-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4045-s{opacity:0;animation:ov4045-w 16s infinite}
.ov4045-c0{animation-delay:0s}
.ov4045-c1{animation-delay:4s}
.ov4045-c2{animation-delay:8s}
.ov4045-c3{animation-delay:12s}
@keyframes ov4045-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4045 *{animation:none!important}.ov4045-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4045" aria-label="Adjacent robot groups merge at the first moment they come within distance, processed in time order">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect className="ov4045-b" x={40 + i * 90} y={44} width={66} height={36} rx={7} />
            <text className="ov4045-t" x={73 + i * 90} y={62}>{'group ' + i}</text>
          </g>
        ))}
        <path className="ov4045-hi ov4045-s ov4045-c1" d="M106 62 L 130 62" strokeWidth={3} fill="none" />
        <text className="ov4045-d ov4045-s ov4045-c1" x={118} y={38}>t = 2 merge</text>
        <path className="ov4045-hi ov4045-s ov4045-c2" d="M196 62 L 220 62" strokeWidth={3} fill="none" />
        <text className="ov4045-d ov4045-s ov4045-c2" x={208} y={100}>later merge at t = 5</text>
        <text className="ov4045-cap ov4045-s ov4045-c0" x={160} y={150}>Each adjacent pair has a first meeting time</text>
        <text className="ov4045-cap ov4045-s ov4045-c1" x={160} y={150}>Process meetings in time order</text>
        <text className="ov4045-cap ov4045-s ov4045-c2" x={160} y={150}>Merge each pair into the right-hand group</text>
        <text className="ov4045-cap ov4045-s ov4045-c3 ov4045-e" x={160} y={172}>Goal: the final group structure</text>
      </svg>
      <figcaption>Each adjacent pair of robot groups has a first moment it comes within distance; process those moments in time order and merge into the right-hand group.</figcaption>
    </figure>
  )
}
