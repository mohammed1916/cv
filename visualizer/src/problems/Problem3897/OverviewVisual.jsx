const CSS = `
.ov3897{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3897 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3897-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3897-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3897-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3897-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3897-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3897-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3897-s{opacity:0;animation:ov3897-w 16s infinite}
.ov3897-c0{animation-delay:0s}
.ov3897-c1{animation-delay:4s}
.ov3897-c2{animation-delay:8s}
.ov3897-c3{animation-delay:12s}
@keyframes ov3897-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3897 *{animation:none!important}.ov3897-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const segs = [['1 1 0', 2], ['1 0', 1], ['1 1 1 0 0', 3]]
  return (
    <figure className="ov3897" aria-label="Binary segments of ones then zeros placed in an order that makes the joined binary number largest">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {segs.map(([s], i) => (
          <g key={i}>
            <rect className="ov3897-b" x={24 + i * 100} y={40} width={88} height={34} rx={7} />
            <text className="ov3897-t" x={68 + i * 100} y={57}>{s}</text>
          </g>
        ))}
        <g className="ov3897-s ov3897-c1"><rect className="ov3897-hi" x={24} y={40} width={88} height={34} rx={7} /><text className="ov3897-d" x={68} y={92}>first: the 1 1 0 block</text></g>
        <g className="ov3897-s ov3897-c2"><rect className="ov3897-hi" x={124} y={40} width={88} height={34} rx={7} /><rect className="ov3897-hi" x={224} y={40} width={88} height={34} rx={7} /><text className="ov3897-d" x={160} y={92}>then the rest, joined in order</text></g>
        <text className="ov3897-cap ov3897-s ov3897-c0" x={160} y={130}>Each segment is ones followed by zeros</text>
        <text className="ov3897-cap ov3897-s ov3897-c1" x={160} y={130}>Reorder the segments so the big bits come first</text>
        <text className="ov3897-cap ov3897-s ov3897-c2" x={160} y={130}>Join them into one binary number</text>
        <text className="ov3897-cap ov3897-s ov3897-c3 ov3897-e" x={160} y={130}>Goal: the largest value of the joined number</text>
        <text className="ov3897-d" x={160} y={160}>Taken modulo 1000000007 at the end</text>
      </svg>
      <figcaption>Each segment is a run of ones followed by zeros, and the segments can be reordered before they are joined into one binary number.</figcaption>
    </figure>
  )
}
