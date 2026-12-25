const CSS = `
.ov3950{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3950 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3950-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3950-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3950-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3950-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3950-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3950-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3950-s{opacity:0;animation:ov3950-w 16s infinite}
.ov3950-c0{animation-delay:0s}
.ov3950-c1{animation-delay:4s}
.ov3950-c2{animation-delay:8s}
.ov3950-c3{animation-delay:12s}
@keyframes ov3950-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3950 *{animation:none!important}.ov3950-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const bits = [1, 1, 0, 1, 1, 0, 0]
  return (
    <figure className="ov3950" aria-label="Bits scanned from the lowest end, marking each place where two set bits sit next to each other">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {bits.map((b, i) => (
          <g key={i}>
            <rect className="ov3950-b" x={24 + i * 42} y={40} width={34} height={34} rx={6} />
            <text className="ov3950-t" x={41 + i * 42} y={57}>{b}</text>
            <text className="ov3950-d" x={41 + i * 42} y={90}>{'bit ' + i}</text>
          </g>
        ))}
        <rect className="ov3950-hi ov3950-s ov3950-c1" x={20} y={36} width={80} height={42} rx={8} />
        <rect className="ov3950-hi ov3950-s ov3950-c2" x={104} y={36} width={80} height={42} rx={8} />
        <text className="ov3950-d ov3950-s ov3950-c1" x={60} y={108}>pair 0-1: both set</text>
        <text className="ov3950-d ov3950-s ov3950-c2" x={144} y={108}>pair 3-4: both set</text>
        <text className="ov3950-cap ov3950-s ov3950-c0" x={160} y={146}>Scan the bits of n from the lowest end</text>
        <text className="ov3950-cap ov3950-s ov3950-c1" x={160} y={146}>Count each place with two adjacent 1s</text>
        <text className="ov3950-cap ov3950-s ov3950-c2" x={160} y={146}>Adjacent pairs are counted once each</text>
        <text className="ov3950-cap ov3950-s ov3950-c3 ov3950-e" x={160} y={172}>Goal: number of adjacent set-bit pairs</text>
      </svg>
      <figcaption>Scan the bits of n from the lowest end, counting each place where two set bits sit next to each other.</figcaption>
    </figure>
  )
}
