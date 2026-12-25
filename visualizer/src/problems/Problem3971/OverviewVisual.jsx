const CSS = `
.ov3971{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3971 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3971-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3971-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3971-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3971-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3971-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3971-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3971-s{opacity:0;animation:ov3971-w 16s infinite}
.ov3971-c0{animation-delay:0s}
.ov3971-c1{animation-delay:4s}
.ov3971-c2{animation-delay:8s}
.ov3971-c3{animation-delay:12s}
@keyframes ov3971-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3971 *{animation:none!important}.ov3971-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const g = [9, 6, 4, 2]
  return (
    <figure className="ov3971" aria-label="Each pick adds the current largest gain, and every index gives smaller gains as it is reused">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {g.map((x, i) => (
          <g key={i}>
            <rect className={i === 0 ? 'ov3971-hi' : 'ov3971-b'} x={40 + i * 64} y={120 - x * 6} width={44} height={x * 6} rx={5} />
            <text className="ov3971-t" x={62 + i * 64} y={138}>{x}</text>
          </g>
        ))}
        <rect className="ov3971-hi ov3971-s ov3971-c1" x={40} y={60} width={44} height={60} rx={5} />
        <text className="ov3971-d ov3971-s ov3971-c1" x={62} y={52}>take 9 first</text>
        <rect className="ov3971-hi ov3971-s ov3971-c2" x={104} y={84} width={44} height={36} rx={5} />
        <text className="ov3971-d ov3971-s ov3971-c2" x={126} y={78}>next largest gain: 6</text>
        <text className="ov3971-cap ov3971-s ov3971-c0" x={160} y={172}>Gains fall each time an index is reused</text>
        <text className="ov3971-cap ov3971-s ov3971-c1" x={160} y={172}>Take the largest current gain</text>
        <text className="ov3971-cap ov3971-s ov3971-c2" x={160} y={172}>Repeat m times while the gain stays positive</text>
        <text className="ov3971-cap ov3971-s ov3971-c3 ov3971-e" x={160} y={172}>Goal: maximum total value</text>
      </svg>
      <figcaption>Each index gives smaller gains every time it is picked, so greedily take the largest current gain, m times, while it stays positive.</figcaption>
    </figure>
  )
}
