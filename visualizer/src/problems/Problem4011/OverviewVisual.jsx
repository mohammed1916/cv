const CSS = `
.ov4011{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4011 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4011-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4011-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4011-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4011-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4011-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4011-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4011-s{opacity:0;animation:ov4011-w 16s infinite}
.ov4011-c0{animation-delay:0s}
.ov4011-c1{animation-delay:4s}
.ov4011-c2{animation-delay:8s}
.ov4011-c3{animation-delay:12s}
@keyframes ov4011-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4011 *{animation:none!important}.ov4011-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [1, 0, 1, 1]
  return (
    <figure className="ov4011" aria-label="Subarrays extended to the right with running even and odd counts, testing the ratio against a and b">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className={x ? 'ov4011-hi' : 'ov4011-b'} x={34 + i * 60} y={40} width={44} height={36} rx={6} />
            <text className="ov4011-t" x={56 + i * 60} y={58}>{x ? 'odd' : 'even'}</text>
          </g>
        ))}
        <rect className="ov4011-hi ov4011-s ov4011-c1" x={30} y={36} width={112} height={44} rx={8} />
        <text className="ov4011-d ov4011-s ov4011-c1" x={86} y={100}>window holds an odd value: check the ratio</text>
        <text className="ov4011-d ov4011-s ov4011-c2" x={160} y={120}>even count vs odd count compared without division</text>
        <text className="ov4011-cap ov4011-s ov4011-c0" x={160} y={154}>Extend each subarray one step to the right</text>
        <text className="ov4011-cap ov4011-s ov4011-c1" x={160} y={154}>Keep running even and odd counts</text>
        <text className="ov4011-cap ov4011-s ov4011-c2" x={160} y={154}>Count windows whose ratio is at most a over b</text>
        <text className="ov4011-cap ov4011-s ov4011-c3 ov4011-e" x={160} y={174}>Goal: number of qualifying subarrays</text>
      </svg>
      <figcaption>Extend each subarray to the right, keeping even and odd counts; a subarray counts when it has an odd value and its even-to-odd ratio is at most a/b, compared without division.</figcaption>
    </figure>
  )
}
