const CSS = `
.ov3989{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3989 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3989-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3989-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3989-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3989-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3989-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3989-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3989-s{opacity:0;animation:ov3989-w 16s infinite}
.ov3989-c0{animation-delay:0s}
.ov3989-c1{animation-delay:4s}
.ov3989-c2{animation-delay:8s}
.ov3989-c3{animation-delay:12s}
@keyframes ov3989-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3989 *{animation:none!important}.ov3989-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const cols = [0, 2, 3, 6]
  return (
    <figure className="ov3989" aria-label="Grid columns kept in order so neighbouring kept columns stay within the limit in every row">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {cols.map((x, i) => (
          <g key={i}>
            <rect className={i < 3 ? 'ov3989-hi' : 'ov3989-b'} x={30 + i * 70} y={30} width={50} height={96} rx={6} fill={i < 3 ? undefined : 'var(--surface)'} />
            <text className="ov3989-d" x={55 + i * 70} y={48}>{'col ' + x}</text>
          </g>
        ))}
        <text className="ov3989-d ov3989-s ov3989-c1" x={160} y={142}>gap between kept neighbours must be within the limit</text>
        <text className="ov3989-d ov3989-s ov3989-c2" x={160} y={158}>col 6 is too far from col 3: skipped</text>
        <text className="ov3989-cap ov3989-s ov3989-c0" x={160} y={174}>Keep a subsequence of the columns</text>
        <text className="ov3989-cap ov3989-s ov3989-c3 ov3989-e" x={160} y={174}>Goal: the longest kept subsequence</text>
      </svg>
      <figcaption>Keep a subsequence of grid columns so that, in every row, neighbouring kept columns stay within a fixed limit. A chain DP over column pairs finds the longest such subsequence.</figcaption>
    </figure>
  )
}
