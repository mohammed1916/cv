const CSS = `
.ov3908{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3908 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3908-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3908-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3908-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3908-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3908-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3908-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3908-s{opacity:0;animation:ov3908-w 16s infinite}
.ov3908-c0{animation-delay:0s}
.ov3908-c1{animation-delay:4s}
.ov3908-c2{animation-delay:8s}
.ov3908-c3{animation-delay:12s}
@keyframes ov3908-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3908 *{animation:none!important}.ov3908-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const d = ['4', '1', '7']
  return (
    <figure className="ov3908" aria-label="Decimal digits scanned for a target digit, combined with a leading digit check">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {d.map((ch, i) => (
          <g key={i}>
            <rect className="ov3908-b" x={100 + i * 42} y={30} width={36} height={36} rx={6} />
            <text className="ov3908-t" x={118 + i * 42} y={48}>{ch}</text>
          </g>
        ))}
        <rect className="ov3908-hi ov3908-s ov3908-c0" x={96} y={26} width={44} height={44} rx={8} />
        <text className="ov3908-d ov3908-s ov3908-c0" x={118} y={84}>leading digit 4</text>
        <rect className="ov3908-hi ov3908-s ov3908-c1" x={138} y={26} width={44} height={44} rx={8} />
        <text className="ov3908-d ov3908-s ov3908-c1" x={160} y={96}>target 1 found in the scan</text>
        <text className="ov3908-cap ov3908-s ov3908-c0" x={160} y={130}>Write the number 417 in decimal</text>
        <text className="ov3908-cap ov3908-s ov3908-c1" x={160} y={130}>Does it contain the target digit 1?</text>
        <text className="ov3908-cap ov3908-s ov3908-c2" x={160} y={130}>Does it start with a different digit?</text>
        <text className="ov3908-cap ov3908-s ov3908-c3 ov3908-e" x={160} y={130}>Goal: both conditions true, so it is valid</text>
      </svg>
      <figcaption>Scan decimal digits, test the leading-digit restriction, and combine both conditions.</figcaption>
    </figure>
  )
}
