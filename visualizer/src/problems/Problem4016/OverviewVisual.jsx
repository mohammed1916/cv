const CSS = `
.ov4016{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4016 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4016-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4016-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4016-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4016-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4016-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4016-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4016-s{opacity:0;animation:ov4016-w 16s infinite}
.ov4016-c0{animation-delay:0s}
.ov4016-c1{animation-delay:4s}
.ov4016-c2{animation-delay:8s}
.ov4016-c3{animation-delay:12s}
@keyframes ov4016-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4016 *{animation:none!important}.ov4016-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4016" aria-label="Largest all-one squares tried from the biggest side down, with two non-overlapping squares found">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => (
          <rect key={r + '-' + c} className="ov4016-b" x={70 + c * 34} y={12 + r * 30} width={30} height={26} rx={3} />
        )))}
        <rect className="ov4016-hi ov4016-s ov4016-c1" x={70} y={12} width={64} height={56} rx={5} />
        <rect className="ov4016-hi ov4016-s ov4016-c2" x={172} y={80} width={62} height={56} rx={5} />
        <text className="ov4016-d ov4016-s ov4016-c2" x={160} y={160}>two squares share no cell</text>
        <text className="ov4016-cap ov4016-s ov4016-c0" x={160} y={172}>Try the largest side first</text>
        <text className="ov4016-cap ov4016-s ov4016-c1" x={160} y={172}>List squares of ones at each side</text>
        <text className="ov4016-cap ov4016-s ov4016-c3 ov4016-e" x={160} y={172}>Goal: largest area of two disjoint squares</text>
      </svg>
      <figcaption>Try the largest side first. For each side, list the all-one squares and look for two that do not share a cell; the answer is that side squared times two.</figcaption>
    </figure>
  )
}
