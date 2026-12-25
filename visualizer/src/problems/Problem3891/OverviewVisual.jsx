const CSS = `
.ov3891{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3891 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3891-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3891-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3891-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3891-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3891-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3891-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3891-s{opacity:0;animation:ov3891-w 16s infinite}
.ov3891-c0{animation-delay:0s}
.ov3891-c1{animation-delay:4s}
.ov3891-c2{animation-delay:8s}
.ov3891-c3{animation-delay:12s}
@keyframes ov3891-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3891 *{animation:none!important}.ov3891-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const h = [2, 3, 3, 1, 4]
  return (
    <figure className="ov3891" aria-label="Bars where raising one interior bar makes it a strict peak with the fewest raises">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {h.map((v, i) => (
          <g key={i}>
            <rect className="ov3891-b" x={40 + i * 56} y={130 - v * 16} width={40} height={v * 16} />
            <text className="ov3891-t" x={60 + i * 56} y={144}>{v}</text>
          </g>
        ))}
        <path className="ov3891-hi ov3891-s ov3891-c1" d="M130 98 L130 66" strokeWidth={3} fill="none" />
        <text className="ov3891-d ov3891-s ov3891-c1" x={150} y={62}>raise 3 to 4</text>
        <rect className="ov3891-hi ov3891-s ov3891-c2" x={96} y={54} width={40} height={76} />
        <text className="ov3891-cap ov3891-s ov3891-c0" x={160} y={168}>Interior bars: each must beat both neighbours</text>
        <text className="ov3891-cap ov3891-s ov3891-c1" x={160} y={168}>Raise one bar just enough to become a strict peak</text>
        <text className="ov3891-cap ov3891-s ov3891-c2" x={160} y={168}>Choose raises that keep the most peaks</text>
        <text className="ov3891-cap ov3891-s ov3891-c3 ov3891-e" x={160} y={168}>Goal: most peaks possible, using the fewest raises</text>
      </svg>
      <figcaption>Make as many interior positions strict peaks as possible by raising values, then use the fewest raises.</figcaption>
    </figure>
  )
}
