const CSS = `
.ov3920{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3920 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3920-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3920-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3920-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3920-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3920-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3920-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3920-s{opacity:0;animation:ov3920-w 16s infinite}
.ov3920-c0{animation-delay:0s}
.ov3920-c1{animation-delay:4s}
.ov3920-c2{animation-delay:8s}
.ov3920-c3{animation-delay:12s}
@keyframes ov3920-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3920 *{animation:none!important}.ov3920-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [0, 2, 1, 4, 3]
  return (
    <figure className="ov3920" aria-label="Values checked against the index they would land on after earlier deletions">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3920-b" x={30 + i * 56} y={40} width={44} height={36} rx={6} />
            <text className="ov3920-t" x={52 + i * 56} y={58}>{x}</text>
            <text className="ov3920-d" x={52 + i * 56} y={92}>{'pos ' + i}</text>
          </g>
        ))}
        <rect className="ov3920-hi ov3920-s ov3920-c1" x={86} y={36} width={44} height={44} rx={8} />
        <text className="ov3920-d ov3920-s ov3920-c1" x={108} y={112}>value 2 fixed if it lands at 2</text>
        <rect className="ov3920-hi ov3920-s ov3920-c2" x={198} y={36} width={44} height={44} rx={8} />
        <text className="ov3920-d ov3920-s ov3920-c2" x={220} y={112}>kept survivors shift later indices</text>
        <text className="ov3920-cap ov3920-s ov3920-c0" x={160} y={150}>A fixed point: value equals its final index</text>
        <text className="ov3920-cap ov3920-s ov3920-c1" x={160} y={150}>Test each value against its landing index</text>
        <text className="ov3920-cap ov3920-s ov3920-c2" x={160} y={150}>Track the best count per number of survivors</text>
        <text className="ov3920-cap ov3920-s ov3920-c3 ov3920-e" x={160} y={150}>Goal: the most fixed points after deletions</text>
      </svg>
      <figcaption>Track the best count for each number of kept survivors, so each value is checked against the index it would land on.</figcaption>
    </figure>
  )
}
