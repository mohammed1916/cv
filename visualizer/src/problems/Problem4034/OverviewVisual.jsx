const CSS = `
.ov4034{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4034 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4034-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4034-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4034-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4034-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4034-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4034-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4034-s{opacity:0;animation:ov4034-w 16s infinite}
.ov4034-c0{animation-delay:0s}
.ov4034-c1{animation-delay:4s}
.ov4034-c2{animation-delay:8s}
.ov4034-c3{animation-delay:12s}
@keyframes ov4034-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4034 *{animation:none!important}.ov4034-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4034" aria-label="A bishop spreading diagonal slides outward from the source, with the first wave touching the target giving the fewest moves">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => (
          <rect key={r + '-' + c} className="ov4034-b" x={40 + c * 46} y={14 + r * 38} width={40} height={32} rx={4} />
        )))}
        <circle className="ov4034-hi" cx={63} cy={33} r={10} />
        <circle className="ov4034-hi ov4034-s ov4034-c1" cx={155} cy={71} r={10} />
        <circle className="ov4034-hi ov4034-s ov4034-c2" cx={247} cy={109} r={10} />
        <text className="ov4034-d ov4034-s ov4034-c1" x={160} y={96}>first diagonal slide reaches the second square</text>
        <text className="ov4034-cap ov4034-s ov4034-c0" x={160} y={160}>Spread outward from the source one slide at a time</text>
        <text className="ov4034-cap ov4034-s ov4034-c1" x={160} y={160}>Each wave reaches new diagonal squares</text>
        <text className="ov4034-cap ov4034-s ov4034-c2" x={160} y={160}>The first wave touching the target gives the count</text>
        <text className="ov4034-cap ov4034-s ov4034-c3 ov4034-e" x={160} y={176}>Goal: fewest bishop moves to the target</text>
      </svg>
      <figcaption>Spread outward from the source one diagonal slide at a time; the first wave to touch the target gives the fewest moves.</figcaption>
    </figure>
  )
}
