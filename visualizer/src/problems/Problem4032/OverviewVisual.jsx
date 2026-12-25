const CSS = `
.ov4032{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4032 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4032-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4032-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4032-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4032-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4032-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4032-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4032-s{opacity:0;animation:ov4032-w 16s infinite}
.ov4032-c0{animation-delay:0s}
.ov4032-c1{animation-delay:4s}
.ov4032-c2{animation-delay:8s}
.ov4032-c3{animation-delay:12s}
@keyframes ov4032-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4032 *{animation:none!important}.ov4032-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [6, 10, 3, 14, 5]
  return (
    <figure className="ov4032" aria-label="A window over the array grows while its primes stay within k, shrinking when a new distinct prime exceeds the limit">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov4032-b" x={24 + i * 56} y={46} width={44} height={36} rx={6} />
            <text className="ov4032-t" x={46 + i * 56} y={64}>{x}</text>
          </g>
        ))}
        <rect className="ov4032-hi ov4032-s ov4032-c1" x={20} y={42} width={112} height={44} rx={8} />
        <text className="ov4032-d ov4032-s ov4032-c1" x={76} y={104}>window 6, 10 has primes 2, 3, 5 counted</text>
        <rect className="ov4032-hi ov4032-s ov4032-c2" x={20} y={42} width={168} height={44} rx={8} />
        <text className="ov4032-d ov4032-s ov4032-c2" x={104} y={124}>adding 14 brings in 7: shrink from the left</text>
        <text className="ov4032-cap ov4032-s ov4032-c0" x={160} y={158}>Grow the window to the right</text>
        <text className="ov4032-cap ov4032-s ov4032-c1" x={160} y={158}>Track distinct primes in the window</text>
        <text className="ov4032-cap ov4032-s ov4032-c2" x={160} y={158}>Shrink whenever more than k appear</text>
        <text className="ov4032-cap ov4032-s ov4032-c3 ov4032-e" x={160} y={176}>Goal: longest valid window</text>
      </svg>
      <figcaption>Slide a window over the array and track how many windows primes are present, shrinking whenever more than k distinct primes appear.</figcaption>
    </figure>
  )
}
