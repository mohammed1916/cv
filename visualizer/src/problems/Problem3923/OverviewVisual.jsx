const CSS = `
.ov3923{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3923 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3923-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3923-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3923-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3923-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3923-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3923-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3923-s{opacity:0;animation:ov3923-w 16s infinite}
.ov3923-c0{animation-delay:0s}
.ov3923-c1{animation-delay:4s}
.ov3923-c2{animation-delay:8s}
.ov3923-c3{animation-delay:12s}
@keyframes ov3923-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3923 *{animation:none!important}.ov3923-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3923" aria-label="Triples grow generation by generation through floored midpoints of known pairs until the target appears">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3923-b" x={24} y={30} width={130} height={40} rx={8} />
        <text className="ov3923-t" x={89} y={50}>generation 0: start triples</text>
        <rect className="ov3923-b" x={170} y={30} width={130} height={40} rx={8} />
        <text className="ov3923-t" x={235} y={50}>new midpoints added</text>
        <path className="ov3923-ln ov3923-s ov3923-c1" d="M154 50 L170 50" />
        <rect className="ov3923-hi ov3923-s ov3923-c2" x={100} y={92} width={120} height={36} rx={8} />
        <text className="ov3923-t ov3923-s ov3923-c2" x={160} y={110}>target found</text>
        <text className="ov3923-cap ov3923-s ov3923-c0" x={160} y={146}>Start from the known triples</text>
        <text className="ov3923-cap ov3923-s ov3923-c1" x={160} y={146}>Pair distinct triples; take floored midpoints</text>
        <text className="ov3923-cap ov3923-s ov3923-c2" x={160} y={146}>Repeat generation by generation</text>
        <text className="ov3923-cap ov3923-s ov3923-c3 ov3923-e" x={160} y={146}>Goal: the first generation containing the target</text>
        <text className="ov3923-d" x={160} y={170}>Floored midpoint: each coordinate rounds down</text>
      </svg>
      <figcaption>Grow the set of reachable triples one generation at a time, using floored midpoints of distinct known pairs, until the target appears.</figcaption>
    </figure>
  )
}
