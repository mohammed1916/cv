const CSS = `
.ov4007{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4007 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4007-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4007-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4007-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4007-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4007-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4007-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4007-s{opacity:0;animation:ov4007-w 16s infinite}
.ov4007-c0{animation-delay:0s}
.ov4007-c1{animation-delay:4s}
.ov4007-c2{animation-delay:8s}
.ov4007-c3{animation-delay:12s}
@keyframes ov4007-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4007 *{animation:none!important}.ov4007-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const planks = [[4, 2], [6, 1], [4, 3]]
  return (
    <figure className="ov4007" aria-label="For each height, planks of that height stand alone while the rest pair into matching sums">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {planks.map(([h, c], i) => (
          <g key={i}>
            <rect className="ov4007-b" x={36 + i * 92} y={130 - h * 12} width={56} height={h * 12} />
            <text className="ov4007-d" x={64 + i * 92} y={146}>{'h ' + h + ' x' + c}</text>
          </g>
        ))}
        <rect className="ov4007-hi ov4007-s ov4007-c1" x={36} y={130 - 4 * 12} width={56} height={48} />
        <text className="ov4007-d ov4007-s ov4007-c1" x={64} y={60}>height 4 used alone</text>
        <path className="ov4007-hi ov4007-s ov4007-c2" d="M128 120 L 220 120" strokeWidth={2} fill="none" />
        <text className="ov4007-d ov4007-s ov4007-c2" x={174} y={110}>pairs: 6 and 4 match a sum</text>
        <text className="ov4007-cap ov4007-s ov4007-c0" x={160} y={172}>Candidate heights from the fence list</text>
        <text className="ov4007-cap ov4007-s ov4007-c1" x={160} y={172}>Use the originals of that height alone</text>
        <text className="ov4007-cap ov4007-s ov4007-c2" x={160} y={172}>Pair up the rest into matching sums</text>
        <text className="ov4007-cap ov4007-s ov4007-c3 ov4007-e" x={160} y={172}>Goal: candidate with the most planks</text>
      </svg>
      <figcaption>For each candidate height, use originals of that height alone and pair up the rest into matching sums; keep the candidate with the most planks.</figcaption>
    </figure>
  )
}
