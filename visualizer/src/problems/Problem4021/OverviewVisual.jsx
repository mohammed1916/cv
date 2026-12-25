const CSS = `
.ov4021{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4021 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4021-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4021-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4021-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4021-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4021-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4021-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4021-s{opacity:0;animation:ov4021-w 16s infinite}
.ov4021-c0{animation-delay:0s}
.ov4021-c1{animation-delay:4s}
.ov4021-c2{animation-delay:8s}
.ov4021-c3{animation-delay:12s}
@keyframes ov4021-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4021 *{animation:none!important}.ov4021-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const s = ['a', 'b', 'c', 'a']
  return (
    <figure className="ov4021" aria-label="Each rotation of the string checks mirror pairs, paying the cheapest forward increments for mismatches">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {s.map((x, i) => (
          <g key={i}>
            <rect className="ov4021-b" x={34 + i * 60} y={40} width={44} height={36} rx={6} />
            <text className="ov4021-t" x={56 + i * 60} y={58}>{x}</text>
          </g>
        ))}
        <path className="ov4021-hi ov4021-s ov4021-c1" d="M56 80 Q 130 110 204 80" fill="none" strokeWidth={2} />
        <text className="ov4021-d ov4021-s ov4021-c1" x={130} y={112}>mirror pair a and a: no cost</text>
        <path className="ov4021-hi ov4021-s ov4021-c2" d="M116 80 Q 160 130 176 80" fill="none" strokeWidth={2} strokeDasharray="4 3" />
        <text className="ov4021-d ov4021-s ov4021-c2" x={160} y={140}>b and c: forward increments to match</text>
        <text className="ov4021-cap ov4021-s ov4021-c0" x={160} y={168}>Try each rotation of the string</text>
        <text className="ov4021-cap ov4021-s ov4021-c1" x={160} y={168}>Match each mirror pair</text>
        <text className="ov4021-cap ov4021-s ov4021-c3 ov4021-e" x={160} y={178}>Goal: cheapest rotation to a palindrome</text>
      </svg>
      <figcaption>Try every rotation, pay for each mismatched mirror pair with the cheapest forward increments, and keep the best total.</figcaption>
    </figure>
  )
}
