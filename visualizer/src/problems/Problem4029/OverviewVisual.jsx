const CSS = `
.ov4029{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4029 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4029-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4029-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4029-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4029-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4029-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4029-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4029-s{opacity:0;animation:ov4029-w 16s infinite}
.ov4029-c0{animation-delay:0s}
.ov4029-c1{animation-delay:4s}
.ov4029-c2{animation-delay:8s}
.ov4029-c3{animation-delay:12s}
@keyframes ov4029-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4029 *{animation:none!important}.ov4029-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4029" aria-label="Subsets of requests with their earliest finish times and last request served, extended one request at a time">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov4029-b" x={24} y={24} width={70} height={34} rx={7} />
        <text className="ov4029-d" x={59} y={44}>{'{}'}</text>
        <rect className="ov4029-b" x={120} y={24} width={70} height={34} rx={7} />
        <text className="ov4029-d" x={155} y={44}>{'{1}'}</text>
        <rect className="ov4029-b" x={216} y={24} width={70} height={34} rx={7} />
        <text className="ov4029-d" x={251} y={44}>{'{2}'}</text>
        <rect className="ov4029-hi ov4029-s ov4029-c1" x={120} y={24} width={70} height={34} rx={7} />
        <rect className="ov4029-hi ov4029-s ov4029-c2" x={120} y={86} width={166} height={34} rx={7} />
        <text className="ov4029-d ov4029-s ov4029-c2" x={203} y={108}>{'{1, 2}: earliest finish for this subset'}</text>
        <text className="ov4029-cap ov4029-s ov4029-c0" x={160} y={150}>Start with the empty set</text>
        <text className="ov4029-cap ov4029-s ov4029-c1" x={160} y={150}>Extend by serving one more request</text>
        <text className="ov4029-cap ov4029-s ov4029-c2" x={160} y={150}>Keep the earliest finish for each subset and last stop</text>
        <text className="ov4029-cap ov4029-s ov4029-c3 ov4029-e" x={160} y={172}>Goal: earliest finish when all requests are served</text>
      </svg>
      <figcaption>Track the earliest finish time for every subset of requests and every last request served, extending one request at a time.</figcaption>
    </figure>
  )
}
