const CSS = `
.ov4013{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4013 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4013-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4013-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4013-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4013-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4013-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4013-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4013-s{opacity:0;animation:ov4013-w 16s infinite}
.ov4013-c0{animation-delay:0s}
.ov4013-c1{animation-delay:4s}
.ov4013-c2{animation-delay:8s}
.ov4013-c3{animation-delay:12s}
@keyframes ov4013-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4013 *{animation:none!important}.ov4013-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const pre = [0, 1, -1, 2, 0]
  return (
    <figure className="ov4013" aria-label="Running prefix scores; each new prefix counts earlier prefixes that are low enough">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {pre.map((x, i) => (
          <g key={i}>
            <rect className="ov4013-b" x={24 + i * 56} y={40} width={44} height={36} rx={6} />
            <text className="ov4013-t" x={46 + i * 56} y={58}>{x}</text>
          </g>
        ))}
        <rect className="ov4013-hi ov4013-s ov4013-c1" x={24 + 3 * 56} y={36} width={44} height={44} rx={8} />
        <path className="ov4013-hi ov4013-s ov4013-c2" d="M46 82 Q 130 112 214 82" fill="none" strokeWidth={2} />
        <text className="ov4013-d ov4013-s ov4013-c2" x={130} y={116}>earlier scores large enough are counted</text>
        <text className="ov4013-cap ov4013-s ov4013-c0" x={160} y={150}>Turn the ratio test into a running score</text>
        <text className="ov4013-cap ov4013-s ov4013-c1" x={160} y={150}>Each new prefix score is compared to the past</text>
        <text className="ov4013-cap ov4013-s ov4013-c2" x={160} y={150}>Count earlier prefixes that are large enough</text>
        <text className="ov4013-cap ov4013-s ov4013-c3 ov4013-e" x={160} y={172}>Goal: number of qualifying subarrays</text>
      </svg>
      <figcaption>Turn the ratio test into a running score and count earlier prefix scores that are large enough.</figcaption>
    </figure>
  )
}
