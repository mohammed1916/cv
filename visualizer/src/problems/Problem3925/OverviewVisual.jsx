const CSS = `
.ov3925{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3925 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3925-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3925-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3925-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3925-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3925-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3925-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3925-s{opacity:0;animation:ov3925-w 16s infinite}
.ov3925-c0{animation-delay:0s}
.ov3925-c1{animation-delay:4s}
.ov3925-c2{animation-delay:8s}
.ov3925-c3{animation-delay:12s}
@keyframes ov3925-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3925 *{animation:none!important}.ov3925-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const a = [1, 2, 3]
  const r = [3, 2, 1]
  return (
    <figure className="ov3925" aria-label="An array copied in order, then appended again from last element to first">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {a.map((x, i) => (
          <g key={'a' + i}>
            <rect className="ov3925-b" x={22 + i * 46} y={40} width={38} height={34} rx={6} />
            <text className="ov3925-t" x={41 + i * 46} y={57}>{x}</text>
          </g>
        ))}
        {r.map((x, i) => (
          <g key={'r' + i} className="ov3925-s ov3925-c1">
            <rect className="ov3925-hi" x={170 + i * 46} y={40} width={38} height={34} rx={6} />
            <text className="ov3925-t" x={189 + i * 46} y={57}>{x}</text>
          </g>
        ))}
        <path className="ov3925-ln ov3925-s ov3925-c1" d="M170 90 L 300 90" strokeDasharray="4 3" />
        <text className="ov3925-d ov3925-s ov3925-c1" x={236} y={104}>read from last element to first</text>
        <text className="ov3925-cap ov3925-s ov3925-c0" x={160} y={144}>Copy the array in its original order</text>
        <text className="ov3925-cap ov3925-s ov3925-c1" x={160} y={144}>Append it again, reading backwards</text>
        <text className="ov3925-cap ov3925-s ov3925-c2" x={160} y={144}>The result has length twice n</text>
        <text className="ov3925-cap ov3925-s ov3925-c3 ov3925-e" x={160} y={144}>Goal: [1, 2, 3, 3, 2, 1]</text>
      </svg>
      <figcaption>Copy the array in order, then append it again from last element to first.</figcaption>
    </figure>
  )
}
