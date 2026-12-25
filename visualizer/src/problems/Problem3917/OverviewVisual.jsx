const CSS = `
.ov3917{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3917 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3917-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3917-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3917-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3917-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3917-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3917-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3917-s{opacity:0;animation:ov3917-w 16s infinite}
.ov3917-c0{animation-delay:0s}
.ov3917-c1{animation-delay:4s}
.ov3917-c2{animation-delay:8s}
.ov3917-c3{animation-delay:12s}
@keyframes ov3917-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3917 *{animation:none!important}.ov3917-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [2, 5, 4, 7]
  return (
    <figure className="ov3917" aria-label="Each index scans forward and tallies later values with a different parity">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3917-b" x={34 + i * 70} y={40} width={44} height={36} rx={6} />
            <text className="ov3917-t" x={56 + i * 70} y={58}>{x}</text>
            <text className="ov3917-d" x={56 + i * 70} y={92}>{'count ' + [1, 2, 1, 0][i]}</text>
          </g>
        ))}
        <rect className="ov3917-hi ov3917-s ov3917-c0" x={30} y={36} width={52} height={44} rx={8} />
        <path className="ov3917-hi ov3917-s ov3917-c1" d="M96 58 L 166 58 L 236 58" fill="none" strokeWidth={2} strokeDasharray="4 3" />
        <text className="ov3917-d ov3917-s ov3917-c1" x={160} y={36}>5 at index 1 has parity different from 2</text>
        <text className="ov3917-cap ov3917-s ov3917-c0" x={160} y={140}>Index 0 holds 2 (even)</text>
        <text className="ov3917-cap ov3917-s ov3917-c1" x={160} y={140}>Scan forward: count the odd values later</text>
        <text className="ov3917-cap ov3917-s ov3917-c2" x={160} y={140}>Repeat for every index</text>
        <text className="ov3917-cap ov3917-s ov3917-c3 ov3917-e" x={160} y={140}>Goal: a tally per index of opposite-parity values after it</text>
      </svg>
      <figcaption>Scan each index forward and tally the later values whose parity differs from its own.</figcaption>
    </figure>
  )
}
