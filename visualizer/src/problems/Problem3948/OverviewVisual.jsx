const CSS = `
.ov3948{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3948 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3948-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3948-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3948-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3948-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3948-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3948-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3948-s{opacity:0;animation:ov3948-w 16s infinite}
.ov3948-c0{animation-delay:0s}
.ov3948-c1{animation-delay:4s}
.ov3948-c2{animation-delay:8s}
.ov3948-c3{animation-delay:12s}
@keyframes ov3948-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3948 *{animation:none!important}.ov3948-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const a = [0, 1, 0, 2]
  return (
    <figure className="ov3948" aria-label="An array cut into consecutive segments, each labelled with its mex, choosing the largest reachable mex">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {a.map((x, i) => (
          <g key={i}>
            <rect className="ov3948-b" x={24 + i * 60} y={44} width={48} height={34} rx={6} />
            <text className="ov3948-t" x={48 + i * 60} y={61}>{x}</text>
          </g>
        ))}
        <rect className="ov3948-hi ov3948-s ov3948-c1" x={20} y={38} width={108} height={46} rx={8} />
        <text className="ov3948-d ov3948-s ov3948-c1" x={74} y={100}>segment [0, 1] has mex 2</text>
        <rect className="ov3948-hi ov3948-s ov3948-c2" x={140} y={38} width={108} height={46} rx={8} />
        <text className="ov3948-d ov3948-s ov3948-c2" x={194} y={100}>segment [0, 2] has mex 1</text>
        <text className="ov3948-cap ov3948-s ov3948-c0" x={160} y={142}>Mex: smallest value missing from a segment</text>
        <text className="ov3948-cap ov3948-s ov3948-c1" x={160} y={142}>Take the largest mex the suffix can reach</text>
        <text className="ov3948-cap ov3948-s ov3948-c2" x={160} y={142}>Use the shortest segment that achieves it</text>
        <text className="ov3948-cap ov3948-s ov3948-c3 ov3948-e" x={160} y={172}>Goal: the lexicographically largest mex array</text>
      </svg>
      <figcaption>Cut the array into consecutive segments and record each segment's mex. Grab the largest mex the remaining suffix can reach, using the shortest segment that achieves it.</figcaption>
    </figure>
  )
}
