const CSS = `
.ov3956{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3956 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3956-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3956-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3956-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3956-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3956-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3956-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3956-s{opacity:0;animation:ov3956-w 16s infinite}
.ov3956-c0{animation-delay:0s}
.ov3956-c1{animation-delay:4s}
.ov3956-c2{animation-delay:8s}
.ov3956-c3{animation-delay:12s}
@keyframes ov3956-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3956 *{animation:none!important}.ov3956-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3956" aria-label="A table of best totals by prefix and number of chosen subarrays, filled by adding one subarray at a time">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => (
          <rect key={r + '-' + c} className="ov3956-b" x={60 + c * 60} y={20 + r * 26} width={54} height={22} rx={4} />
        )))}
        <rect className="ov3956-hi ov3956-s ov3956-c1" x={60 + 1 * 60} y={20 + 2 * 26} width={54} height={22} rx={4} />
        <rect className="ov3956-hi ov3956-s ov3956-c2" x={60 + 2 * 60} y={20 + 3 * 26} width={54} height={22} rx={4} />
        <text className="ov3956-d ov3956-s ov3956-c1" x={160} y={140}>entry = best sum for this prefix and count</text>
        <text className="ov3956-cap ov3956-s ov3956-c0" x={160} y={168}>Fill the table prefix by prefix</text>
        <text className="ov3956-cap ov3956-s ov3956-c1" x={160} y={168}>Extend by one subarray of allowed length</text>
        <text className="ov3956-cap ov3956-s ov3956-c2" x={160} y={168}>Read the bottom-right entry for the answer</text>
        <text className="ov3956-cap ov3956-s ov3956-c3 ov3956-e" x={160} y={168}>Goal: maximum total for M subarrays</text>
      </svg>
      <figcaption>Fill a table of best totals for each prefix and number of chosen subarrays, extending by one subarray of allowed length at a time.</figcaption>
    </figure>
  )
}
