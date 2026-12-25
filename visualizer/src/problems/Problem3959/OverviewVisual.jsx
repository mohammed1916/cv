const CSS = `
.ov3959{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3959 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3959-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3959-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3959-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3959-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3959-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3959-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3959-s{opacity:0;animation:ov3959-w 16s infinite}
.ov3959-c0{animation-delay:0s}
.ov3959-c1{animation-delay:4s}
.ov3959-c2{animation-delay:8s}
.ov3959-c3{animation-delay:12s}
@keyframes ov3959-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3959 *{animation:none!important}.ov3959-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const d = ['3', '4']
  return (
    <figure className="ov3959" aria-label="Digits squared and summed, then the plain digit sum subtracted, checked against fifty">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {d.map((x, i) => (
          <g key={i}>
            <rect className="ov3959-b" x={70 + i * 90} y={30} width={60} height={34} rx={7} />
            <text className="ov3959-t" x={100 + i * 90} y={47}>{x}</text>
          </g>
        ))}
        <text className="ov3959-t ov3959-s ov3959-c1" x={160} y={92}>squares: 9 + 16 = 25</text>
        <text className="ov3959-t ov3959-s ov3959-c2" x={160} y={112}>plain sum: 3 + 4 = 7</text>
        <text className="ov3959-t ov3959-s ov3959-c3" x={160} y={132}>25 - 7 = 18: below 50, so false</text>
        <text className="ov3959-cap ov3959-s ov3959-c0" x={160} y={160}>Read each digit of the number</text>
        <text className="ov3959-cap ov3959-s ov3959-c1" x={160} y={160}>Add up the squares of the digits</text>
        <text className="ov3959-cap ov3959-s ov3959-c2" x={160} y={160}>Subtract the plain digit sum</text>
        <text className="ov3959-cap ov3959-s ov3959-c3 ov3959-e" x={160} y={178}>Goal: is the difference at least fifty</text>
      </svg>
      <figcaption>Add up the squares of the digits, subtract the plain digit sum, and check whether the difference reaches fifty.</figcaption>
    </figure>
  )
}
