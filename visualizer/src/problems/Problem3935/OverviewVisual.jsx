const CSS = `
.ov3935{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3935 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3935-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3935-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3935-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3935-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3935-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3935-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3935-s{opacity:0;animation:ov3935-w 16s infinite}
.ov3935-c0{animation-delay:0s}
.ov3935-c1{animation-delay:4s}
.ov3935-c2{animation-delay:8s}
.ov3935-c3{animation-delay:12s}
@keyframes ov3935-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3935 *{animation:none!important}.ov3935-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const sorted = [3, 5, 8, 8, 12]
  return (
    <figure className="ov3935" aria-label="A sorted list where the k-th largest is raised to a power after each insertion, with k changing slowly">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {sorted.map((x, i) => (
          <g key={i}>
            <rect className="ov3935-b" x={22 + i * 56} y={40} width={44} height={34} rx={6} />
            <text className="ov3935-t" x={44 + i * 56} y={57}>{x}</text>
          </g>
        ))}
        <rect className="ov3935-hi ov3935-s ov3935-c1" x={22 + 2 * 56} y={36} width={44} height={42} rx={7} />
        <text className="ov3935-d ov3935-s ov3935-c1" x={160} y={96}>k-th largest with duplicates counted</text>
        <text className="ov3935-d ov3935-s ov3935-c2" x={160} y={112}>k changes by less than 10 between queries</text>
        <text className="ov3935-cap ov3935-s ov3935-c0" x={160} y={150}>Insert the next value into the sorted list</text>
        <text className="ov3935-cap ov3935-s ov3935-c1" x={160} y={150}>Read the k-th largest element</text>
        <text className="ov3935-cap ov3935-s ov3935-c2" x={160} y={150}>Raise p to that power modulo 1000000007</text>
        <text className="ov3935-cap ov3935-s ov3935-c3 ov3935-e" x={160} y={150}>Goal: the power after each step</text>
      </svg>
      <figcaption>After each insert, take the k-th largest element with duplicates counted and raise p to that power modulo 1000000007. Consecutive k values differ by less than 10.</figcaption>
    </figure>
  )
}
