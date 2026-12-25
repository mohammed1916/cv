const CSS = `
.ov3890{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3890 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3890-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3890-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3890-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3890-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3890-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3890-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3890-s{opacity:0;animation:ov3890-w 16s infinite}
.ov3890-c0{animation-delay:0s}
.ov3890-c1{animation-delay:4s}
.ov3890-c2{animation-delay:8s}
.ov3890-c3{animation-delay:12s}
@keyframes ov3890-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3890 *{animation:none!important}.ov3890-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3890" aria-label="Pairs of cubes produce sums; a sum reached by two different pairs is kept">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3890-b" x={30} y={30} width={120} height={40} rx={8} />
        <text className="ov3890-t" x={90} y={50}>1 cubed + 12 cubed</text>
        <rect className="ov3890-b" x={170} y={30} width={120} height={40} rx={8} />
        <text className="ov3890-t" x={230} y={50}>9 cubed + 10 cubed</text>
        <g className="ov3890-s ov3890-c0"><rect className="ov3890-hi" x={30} y={30} width={120} height={40} rx={8} /><text className="ov3890-d" x={90} y={88}>both sums: 1729</text></g>
        <g className="ov3890-s ov3890-c1"><rect className="ov3890-hi" x={170} y={30} width={120} height={40} rx={8} /><text className="ov3890-d" x={230} y={88}>the same sum 1729 again</text></g>
        <g className="ov3890-s ov3890-c2"><rect className="ov3890-hi" x={110} y={110} width={100} height={36} rx={8} /><text className="ov3890-t" x={160} y={128}>1729: count 2</text></g>
        <text className="ov3890-cap ov3890-s ov3890-c0" x={160} y={160}>Enumerate pairs of cubes up to the limit</text>
        <text className="ov3890-cap ov3890-s ov3890-c1" x={160} y={160}>Count each sum as it appears</text>
        <text className="ov3890-cap ov3890-s ov3890-c2" x={160} y={160}>Keep sums reached at least twice</text>
        <text className="ov3890-cap ov3890-s ov3890-c3 ov3890-e" x={160} y={160}>Goal: every sum reached by two different pairs</text>
      </svg>
      <figcaption>Enumerate every pair of cubes up to the limit, count each sum, and keep the sums reached at least twice.</figcaption>
    </figure>
  )
}
