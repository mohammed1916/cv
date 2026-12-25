const CSS = `
.ov3979{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3979 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3979-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3979-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3979-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3979-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3979-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3979-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3979-s{opacity:0;animation:ov3979-w 16s infinite}
.ov3979-c0{animation-delay:0s}
.ov3979-c1{animation-delay:4s}
.ov3979-c2{animation-delay:8s}
.ov3979-c3{animation-delay:12s}
@keyframes ov3979-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3979 *{animation:none!important}.ov3979-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [5, 1, 8, 2, 6]
  return (
    <figure className="ov3979" aria-label="Two positions at least k apart paired for the largest sum, with the best allowed left value tracked as the right end moves">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3979-b" x={24 + i * 56} y={46} width={44} height={36} rx={6} />
            <text className="ov3979-t" x={46 + i * 56} y={64}>{x}</text>
          </g>
        ))}
        <path className="ov3979-hi ov3979-s ov3979-c1" d="M46 84 Q 150 120 242 84" fill="none" strokeWidth={2.5} />
        <text className="ov3979-d ov3979-s ov3979-c1" x={150} y={116}>left 0 and right 3 are 3 apart</text>
        <rect className="ov3979-hi ov3979-s ov3979-c2" x={24 + 4 * 56} y={42} width={44} height={44} rx={8} />
        <text className="ov3979-d ov3979-s ov3979-c2" x={200} y={34}>right end 6: best earlier left is 8 at index 2</text>
        <text className="ov3979-cap ov3979-s ov3979-c0" x={160} y={160}>Pairs must be at least k positions apart</text>
        <text className="ov3979-cap ov3979-s ov3979-c1" x={160} y={160}>Pair the right end with the best allowed left value</text>
        <text className="ov3979-cap ov3979-s ov3979-c2" x={160} y={160}>Track the best left value as the right end advances</text>
        <text className="ov3979-cap ov3979-s ov3979-c3 ov3979-e" x={160} y={178}>Goal: the largest valid pair sum in one scan</text>
      </svg>
      <figcaption>Pick two positions at least k apart and maximise their sum. Walking the right end forward while tracking the best value that is allowed to pair with it keeps the scan linear.</figcaption>
    </figure>
  )
}
