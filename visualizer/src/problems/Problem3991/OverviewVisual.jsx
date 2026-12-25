const CSS = `
.ov3991{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3991 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3991-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3991-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3991-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3991-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3991-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3991-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3991-s{opacity:0;animation:ov3991-w 16s infinite}
.ov3991-c0{animation-delay:0s}
.ov3991-c1{animation-delay:4s}
.ov3991-c2{animation-delay:8s}
.ov3991-c3{animation-delay:12s}
@keyframes ov3991-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3991 *{animation:none!important}.ov3991-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const p = [3, 1, 2]
  return (
    <figure className="ov3991" aria-label="A permutation sorted by reversing allowed prefixes, found with breadth-first search over arrangements">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {p.map((x, i) => (
          <g key={i}>
            <rect className="ov3991-b" x={60 + i * 50} y={30} width={42} height={34} rx={6} />
            <text className="ov3991-t" x={81 + i * 50} y={47}>{x}</text>
          </g>
        ))}
        <path className="ov3991-hi ov3991-s ov3991-c1" d="M60 74 Q 110 100 160 74" fill="none" strokeWidth={2} />
        <text className="ov3991-d ov3991-s ov3991-c1" x={110} y={100}>reverse the prefix of length 2</text>
        <g className="ov3991-s ov3991-c2">
          {[1, 3, 2].map((x, i) => (
            <rect key={i} className="ov3991-hi" x={60 + i * 50} y={110} width={42} height={30} rx={6} />
          ))}
        </g>
        <text className="ov3991-d ov3991-s ov3991-c2" x={160} y={160}>next level of arrangements explored</text>
        <text className="ov3991-cap ov3991-s ov3991-c0" x={160} y={174}>Begin with the permutation</text>
        <text className="ov3991-cap ov3991-s ov3991-c3 ov3991-e" x={160} y={174}>Goal: fewest reversals that reach sorted order</text>
      </svg>
      <figcaption>Sort a permutation by reversing prefixes whose lengths are allowed, finding the fewest reversals with a breadth-first search over arrangements.</figcaption>
    </figure>
  )
}
