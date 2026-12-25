const CSS = `
.ov3981{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3981 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3981-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3981-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3981-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3981-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3981-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3981-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3981-s{opacity:0;animation:ov3981-w 16s infinite}
.ov3981-c0{animation-delay:0s}
.ov3981-c1{animation-delay:4s}
.ov3981-c2{animation-delay:8s}
.ov3981-c3{animation-delay:12s}
@keyframes ov3981-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3981 *{animation:none!important}.ov3981-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3981" aria-label="Two words with next-free pointers, counting the ways each target character is reached at each pair of positions">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {'abc'.split('').map((ch, i) => (
          <g key={'w' + i}>
            <rect className="ov3981-b" x={60 + i * 40} y={26} width={32} height={28} rx={5} />
            <text className="ov3981-t" x={76 + i * 40} y={40}>{ch}</text>
          </g>
        ))}
        {'bca'.split('').map((ch, i) => (
          <g key={'v' + i}>
            <rect className="ov3981-b" x={60 + i * 40} y={64} width={32} height={28} rx={5} />
            <text className="ov3981-t" x={76 + i * 40} y={78}>{ch}</text>
          </g>
        ))}
        <rect className="ov3981-hi ov3981-s ov3981-c1" x={56} y={22} width={40} height={36} rx={6} />
        <rect className="ov3981-hi ov3981-s ov3981-c2" x={96} y={60} width={40} height={36} rx={6} />
        <text className="ov3981-d ov3981-s ov3981-c1" x={160} y={116}>pointers (i, j) track next free positions</text>
        <text className="ov3981-d ov3981-s ov3981-c2" x={160} y={132}>each matching letter adds its ways to the pair</text>
        <text className="ov3981-cap ov3981-s ov3981-c0" x={160} y={160}>Two words; the target is built one letter at a time</text>
        <text className="ov3981-cap ov3981-s ov3981-c1" x={160} y={160}>Ways accumulate on each pair of next-free indices</text>
        <text className="ov3981-cap ov3981-s ov3981-c2" x={160} y={160}>Matches advance one or both pointers</text>
        <text className="ov3981-cap ov3981-s ov3981-c3 ov3981-e" x={160} y={178}>Goal: ways to form the target from both strings</text>
      </svg>
      <figcaption>Track how many ways reach each pair of next-free indices in the two words, one target character at a time.</figcaption>
    </figure>
  )
}
