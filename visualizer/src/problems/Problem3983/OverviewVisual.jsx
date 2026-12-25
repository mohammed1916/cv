const CSS = `
.ov3983{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3983 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3983-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3983-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3983-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3983-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3983-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3983-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3983-s{opacity:0;animation:ov3983-w 16s infinite}
.ov3983-c0{animation-delay:0s}
.ov3983-c1{animation-delay:4s}
.ov3983-c2{animation-delay:8s}
.ov3983-c3{animation-delay:12s}
@keyframes ov3983-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3983 *{animation:none!important}.ov3983-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const s = ['a', 'b', 'x', 'c']
  return (
    <figure className="ov3983" aria-label="Greedy prefix and suffix matches find one position where a replacement letter fits between them">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {s.map((ch, i) => (
          <g key={i}>
            <rect className={i === 2 ? 'ov3983-hi' : 'ov3983-b'} x={40 + i * 56} y={40} width={44} height={36} rx={6} />
            <text className="ov3983-t" x={62 + i * 56} y={58}>{ch}</text>
          </g>
        ))}
        <path className="ov3983-ln ov3983-s ov3983-c1" d="M62 84 L 62 96 L 174 96 L 174 84" fill="none" />
        <text className="ov3983-d ov3983-s ov3983-c1" x={118} y={112}>prefix a, b matched greedily</text>
        <text className="ov3983-d ov3983-s ov3983-c2" x={180} y={130}>suffix c matched from the end; replace x</text>
        <text className="ov3983-cap ov3983-s ov3983-c0" x={160} y={160}>Match a prefix from the left</text>
        <text className="ov3983-cap ov3983-s ov3983-c1" x={160} y={160}>Match a suffix from the right</text>
        <text className="ov3983-cap ov3983-s ov3983-c2" x={160} y={160}>One replacement fits between them</text>
        <text className="ov3983-cap ov3983-s ov3983-c3 ov3983-e" x={160} y={178}>Goal: is the target a subsequence after one change</text>
      </svg>
      <figcaption>Match prefixes and suffixes greedily, then look for one position where a replacement letter fits between them.</figcaption>
    </figure>
  )
}
