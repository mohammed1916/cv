const CSS = `
.ov3982{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3982 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3982-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3982-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3982-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3982-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3982-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3982-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3982-s{opacity:0;animation:ov3982-w 16s infinite}
.ov3982-c0{animation-delay:0s}
.ov3982-c1{animation-delay:4s}
.ov3982-c2{animation-delay:8s}
.ov3982-c3{animation-delay:12s}
@keyframes ov3982-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3982 *{animation:none!important}.ov3982-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const rows = [['105', 'range 5'], ['1290', 'range 9'], ['77', 'range 0']]
  return (
    <figure className="ov3982" aria-label="Each number's digit range is largest minus smallest digit, and the numbers with the largest range are added">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {rows.map(([n, r], i) => (
          <g key={n}>
            <rect className={i === 1 ? 'ov3982-hi' : 'ov3982-b'} x={40} y={24 + i * 40} width={120} height={30} rx={6} />
            <text className="ov3982-t" x={100} y={40 + i * 40}>{n}</text>
            <text className="ov3982-d" x={200} y={40 + i * 40}>{r}</text>
          </g>
        ))}
        <text className="ov3982-d ov3982-s ov3982-c1" x={160} y={116}>1290: digits 9 and 0, range 9 is the largest</text>
        <text className="ov3982-t ov3982-s ov3982-c2" x={160} y={140}>sum of the largest-range numbers: 1290</text>
        <text className="ov3982-cap ov3982-s ov3982-c0" x={160} y={166}>Find each number's digit range</text>
        <text className="ov3982-cap ov3982-s ov3982-c1" x={160} y={166}>Compare ranges to the maximum</text>
        <text className="ov3982-cap ov3982-s ov3982-c2" x={160} y={166}>Add the numbers that reach the largest range</text>
        <text className="ov3982-cap ov3982-s ov3982-c3 ov3982-e" x={160} y={178}>Goal: their total sum</text>
      </svg>
      <figcaption>Find each number's digit range, then add up the numbers that reach the largest range.</figcaption>
    </figure>
  )
}
