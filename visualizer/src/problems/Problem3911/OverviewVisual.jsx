const CSS = `
.ov3911{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3911 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3911-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3911-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3911-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3911-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3911-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3911-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3911-s{opacity:0;animation:ov3911-w 16s infinite}
.ov3911-c0{animation-delay:0s}
.ov3911-c1{animation-delay:4s}
.ov3911-c2{animation-delay:8s}
.ov3911-c3{animation-delay:12s}
@keyframes ov3911-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3911 *{animation:none!important}.ov3911-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const ev = [2, 4, 6, 8, 10, 12, 14]
  return (
    <figure className="ov3911" aria-label="Line of even numbers where removed evens are crossed, and the k-th remaining one is found by stepping past them">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {ev.map((v, i) => (
          <g key={v}>
            <rect className="ov3911-b" x={22 + i * 42} y={40} width={34} height={30} rx={6} />
            <text className="ov3911-t" x={39 + i * 42} y={55}>{v}</text>
          </g>
        ))}
        <path className="ov3911-ln ov3911-s ov3911-c1" d="M106 34 L 148 76 M148 34 L106 76" />
        <path className="ov3911-ln ov3911-s ov3911-c1" d="M190 34 L232 76 M232 34 L190 76" />
        <rect className="ov3911-hi ov3911-s ov3911-c2" x={22} y={36} width={34} height={38} rx={6} />
        <rect className="ov3911-hi ov3911-s ov3911-c3" x={64} y={36} width={34} height={38} rx={6} />
        <text className="ov3911-cap ov3911-s ov3911-c0" x={160} y={116}>Start at the k-th even in the whole line</text>
        <text className="ov3911-cap ov3911-s ov3911-c1" x={160} y={116}>Removed evens at or below the answer push it forward</text>
        <text className="ov3911-cap ov3911-s ov3911-c2" x={160} y={116}>Walk left to right past each removed value</text>
        <text className="ov3911-cap ov3911-s ov3911-c3 ov3911-e" x={160} y={116}>Goal: the k-th remaining even for each query</text>
        <text className="ov3911-d" x={160} y={150}>Crossed numbers are removed; highlighted is the running answer</text>
      </svg>
      <figcaption>Start at the k-th even, then move past each removed even that lies at or below the running answer.</figcaption>
    </figure>
  )
}
