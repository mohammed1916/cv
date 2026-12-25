const CSS = `
.ov3922{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3922 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3922-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3922-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3922-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3922-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3922-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3922-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3922-s{opacity:0;animation:ov3922-w 16s infinite}
.ov3922-c0{animation-delay:0s}
.ov3922-c1{animation-delay:4s}
.ov3922-c2{animation-delay:8s}
.ov3922-c3{animation-delay:12s}
@keyframes ov3922-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3922 *{animation:none!important}.ov3922-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const s = ['0', '1', '1', '0', '1']
  return (
    <figure className="ov3922" aria-label="Two greedy progress counters track matches for 011 and 110 while the string is scanned">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {s.map((ch, i) => (
          <g key={i}>
            <rect className="ov3922-b" x={34 + i * 56} y={40} width={44} height={36} rx={6} />
            <text className="ov3922-t" x={56 + i * 56} y={58}>{ch}</text>
          </g>
        ))}
        <rect className="ov3922-hi ov3922-s ov3922-c0" x={30} y={36} width={52} height={44} rx={8} />
        <rect className="ov3922-hi ov3922-s ov3922-c2" x={142} y={36} width={52} height={44} rx={8} />
        <text className="ov3922-t ov3922-s ov3922-c1" x={160} y={104}>progress 011: 1, progress 110: 0</text>
        <text className="ov3922-t ov3922-s ov3922-c2" x={160} y={122}>progress 011: 2, progress 110: 1</text>
        <text className="ov3922-cap ov3922-s ov3922-c0" x={160} y={160}>Start: no progress toward either pattern</text>
        <text className="ov3922-cap ov3922-s ov3922-c1" x={160} y={160}>Each character advances the matching counters</text>
        <text className="ov3922-cap ov3922-s ov3922-c2" x={160} y={160}>Keep the fewest flips for each progress pair</text>
        <text className="ov3922-cap ov3922-s ov3922-c3 ov3922-e" x={160} y={160}>Goal: the fewest flips to make the string coherent</text>
      </svg>
      <figcaption>Track how far the greedy subsequence matches for 011 and 110 at once, keeping the fewest flips for each pair of progress values.</figcaption>
    </figure>
  )
}
