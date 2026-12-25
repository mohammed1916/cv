const CSS = `
.ov3988{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3988 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3988-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3988-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3988-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3988-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3988-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3988-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3988-s{opacity:0;animation:ov3988-w 16s infinite}
.ov3988-c0{animation-delay:0s}
.ov3988-c1{animation-delay:4s}
.ov3988-c2{animation-delay:8s}
.ov3988-c3{animation-delay:12s}
@keyframes ov3988-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3988 *{animation:none!important}.ov3988-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3988" aria-label="A grid of free and blocked cells arranged so exactly k right-and-down routes reach the bottom-right corner">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
          <rect key={r + '-' + c} className={(r + c) % 2 === 0 ? 'ov3988-hi' : 'ov3988-b'} x={90 + c * 46} y={14 + r * 40} width={40} height={34} rx={5} />
        )))}
        <path className="ov3988-ln ov3988-s ov3988-c1" d="M110 31 L 156 31 L 156 71 L 202 71" fill="none" strokeWidth={2} />
        <path className="ov3988-hi ov3988-s ov3988-c2" d="M110 31 L 110 71 L 156 71 L 156 111 L 202 111" fill="none" strokeWidth={2} />
        <text className="ov3988-d ov3988-s ov3988-c1" x={160} y={162}>one route traced in blue</text>
        <text className="ov3988-cap ov3988-s ov3988-c0" x={160} y={176}>Choose free and blocked cells for a grid</text>
        <text className="ov3988-cap ov3988-s ov3988-c2" x={160} y={176}>Count the right-and-down routes it creates</text>
        <text className="ov3988-cap ov3988-s ov3988-c3 ov3988-e" x={160} y={176}>Goal: exactly k routes, or an empty answer</text>
      </svg>
      <figcaption>Build an m by n grid of free and blocked cells with exactly k right-and-down routes from the top-left corner to the bottom-right corner, or return an empty list if no such grid exists.</figcaption>
    </figure>
  )
}
