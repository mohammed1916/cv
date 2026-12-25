const CSS = `
.ov4019{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4019 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4019-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4019-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4019-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4019-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4019-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4019-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4019-s{opacity:0;animation:ov4019-w 16s infinite}
.ov4019-c0{animation-delay:0s}
.ov4019-c1{animation-delay:4s}
.ov4019-c2{animation-delay:8s}
.ov4019-c3{animation-delay:12s}
@keyframes ov4019-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4019 *{animation:none!important}.ov4019-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const s = ['a', 'b', 'a', 'c']
  return (
    <figure className="ov4019" aria-label="The leftmost equal pair within distance k has its right letter removed, repeated until no close pair remains">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {s.map((x, i) => (
          <g key={i}>
            <rect className={i === 0 || i === 2 ? 'ov4019-hi' : 'ov4019-b'} x={34 + i * 56} y={40} width={44} height={36} rx={6} />
            <text className="ov4019-t" x={56 + i * 56} y={58}>{x}</text>
          </g>
        ))}
        <path className="ov4019-hi ov4019-s ov4019-c1" d="M56 80 Q 112 104 168 80" fill="none" strokeWidth={2} />
        <text className="ov4019-d ov4019-s ov4019-c1" x={112} y={112}>a and a are within k: remove the right one</text>
        <text className="ov4019-cap ov4019-s ov4019-c0" x={160} y={150}>Find the leftmost close equal pair</text>
        <text className="ov4019-cap ov4019-s ov4019-c1" x={160} y={150}>Remove its right letter from the string</text>
        <text className="ov4019-cap ov4019-s ov4019-c2" x={160} y={150}>Repeat on the shorter string</text>
        <text className="ov4019-cap ov4019-s ov4019-c3 ov4019-e" x={160} y={172}>Goal: the final string with no close pair</text>
      </svg>
      <figcaption>Find the leftmost equal pair that sits within k positions, drop its right letter, and repeat on the shorter string until no close pair is left.</figcaption>
    </figure>
  )
}
