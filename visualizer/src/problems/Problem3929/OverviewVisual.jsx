const CSS = `
.ov3929{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3929 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3929-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3929-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3929-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3929-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3929-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3929-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3929-s{opacity:0;animation:ov3929-w 16s infinite}
.ov3929-c0{animation-delay:0s}
.ov3929-c1{animation-delay:4s}
.ov3929-c2{animation-delay:8s}
.ov3929-c3{animation-delay:12s}
@keyframes ov3929-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3929 *{animation:none!important}.ov3929-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [2, 1, 3, 1]
  return (
    <figure className="ov3929" aria-label="An array cut into parts where a part with sum s costs s times s plus one over two, using a table of best costs">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3929-b" x={34 + i * 66} y={50} width={58} height={34} rx={6} />
            <text className="ov3929-t" x={63 + i * 66} y={67}>{x}</text>
          </g>
        ))}
        <path className="ov3929-hi ov3929-s ov3929-c1" d="M96 40 L96 92" strokeWidth={3} fill="none" />
        <path className="ov3929-hi ov3929-s ov3929-c2" d="M162 40 L162 92" strokeWidth={3} fill="none" />
        <text className="ov3929-d ov3929-s ov3929-c1" x={130} y={34}>part [2,1] sum 3: cost 6</text>
        <text className="ov3929-d ov3929-s ov3929-c2" x={230} y={34}>part [3] sum 3: cost 6</text>
        <text className="ov3929-cap ov3929-s ov3929-c0" x={160} y={130}>Cut the array into contiguous parts</text>
        <text className="ov3929-cap ov3929-s ov3929-c1" x={160} y={130}>A part of sum s costs s times s plus 1, halved</text>
        <text className="ov3929-cap ov3929-s ov3929-c2" x={160} y={130}>Table: best cost for each prefix and part count</text>
        <text className="ov3929-cap ov3929-s ov3929-c3 ov3929-e" x={160} y={130}>Goal: cheapest total over k parts</text>
      </svg>
      <figcaption>Split the array into k contiguous parts where a part of sum s costs s(s+1)/2, and find the cheapest total with a table of best costs.</figcaption>
    </figure>
  )
}
