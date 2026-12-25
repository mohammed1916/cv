const CSS = `
.ov3877{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3877 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3877-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3877-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3877-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3877-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3877-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3877-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3877-s{opacity:0;animation:ov3877-w 16s infinite}
.ov3877-c0{animation-delay:0s}
.ov3877-c1{animation-delay:4s}
.ov3877-c2{animation-delay:8s}
.ov3877-c3{animation-delay:12s}
@keyframes ov3877-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3877 *{animation:none!important}.ov3877-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3877" aria-label="Elements 1 2 4 7 are kept or removed so the kept XOR hits the target 5">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 170" role="img" aria-hidden="true">
        {[1, 2, 4, 7].map((v, i) => (
          <g key={i}>
            <rect className="ov3877-b" x={40 + i * 66} y={30} width={48} height={36} rx={7} />
            <text className="ov3877-t" x={64 + i * 66} y={48}>{v}</text>
          </g>
        ))}
        <g className="ov3877-s ov3877-c1"><rect className="ov3877-hi" x={40} y={30} width={48} height={36} rx={7} /><text className="ov3877-d" x={64} y={82}>XOR 0 to 1 reachable</text></g>
        <g className="ov3877-s ov3877-c2"><rect className="ov3877-hi" x={106} y={30} width={48} height={36} rx={7} /><rect className="ov3877-hi" x={172} y={30} width={48} height={36} rx={7} /><text className="ov3877-d" x={160} y={82}>keep 2 and 4 as well</text></g>
        <g className="ov3877-s ov3877-c3"><path className="ov3877-ln" d="M238 30 L286 66 M286 30 L238 66" /><text className="ov3877-t" x={262} y={82}>7 removed</text></g>
        <text className="ov3877-cap ov3877-s ov3877-c0" x={160} y={122}>Target XOR is 5; start with the empty subset (XOR 0)</text>
        <text className="ov3877-cap ov3877-s ov3877-c1" x={160} y={122}>Add 1: new XOR values become reachable</text>
        <text className="ov3877-cap ov3877-s ov3877-c2" x={160} y={122}>Keep the subset that reaches XOR 5</text>
        <text className="ov3877-cap ov3877-s ov3877-c3 ov3877-e" x={160} y={122}>Goal: keep the largest such subset, remove the rest</text>
        <text className="ov3877-d" x={160} y={150}>Kept values are highlighted; removed values are crossed out</text>
      </svg>
      <figcaption>Keep the largest subset whose XOR equals the target; every other element is removed.</figcaption>
    </figure>
  )
}
