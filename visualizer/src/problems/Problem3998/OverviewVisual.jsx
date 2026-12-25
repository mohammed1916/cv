const CSS = `
.ov3998{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3998 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3998-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3998-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3998-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3998-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3998-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3998-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3998-s{opacity:0;animation:ov3998-w 16s infinite}
.ov3998-c0{animation-delay:0s}
.ov3998-c1{animation-delay:4s}
.ov3998-c2{animation-delay:8s}
.ov3998-c3{animation-delay:12s}
@keyframes ov3998-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3998 *{animation:none!important}.ov3998-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const p = ['1', '?', '0', '?']
  return (
    <figure className="ov3998" aria-label="A pattern with question marks checked for a filling that keeps zeros ahead of the original at every prefix">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {p.map((x, i) => (
          <g key={i}>
            <rect className={x === '?' ? 'ov3998-hi' : 'ov3998-b'} x={34 + i * 60} y={40} width={44} height={36} rx={6} />
            <text className="ov3998-t" x={56 + i * 60} y={58}>{x}</text>
          </g>
        ))}
        <text className="ov3998-d ov3998-s ov3998-c1" x={160} y={98}>try 0 for the first ?, then check every prefix</text>
        <text className="ov3998-d ov3998-s ov3998-c2" x={160} y={116}>zero count of candidate stays ahead of the original</text>
        <text className="ov3998-cap ov3998-s ov3998-c0" x={160} y={150}>Question marks may be filled either way</text>
        <text className="ov3998-cap ov3998-s ov3998-c1" x={160} y={150}>Sorting a subsequence only moves zeros left</text>
        <text className="ov3998-cap ov3998-s ov3998-c2" x={160} y={150}>Check the prefix condition at every position</text>
        <text className="ov3998-cap ov3998-s ov3998-c3 ov3998-e" x={160} y={172}>Goal: is the pattern reachable</text>
      </svg>
      <figcaption>Sorting any chosen subsequence only moves zeros left. A pattern is reachable when some filling of its question marks keeps the zeros of the candidate ahead of the original at every prefix.</figcaption>
    </figure>
  )
}
