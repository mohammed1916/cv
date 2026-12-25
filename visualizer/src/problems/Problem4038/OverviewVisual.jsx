const CSS = `
.ov4038{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4038 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4038-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4038-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4038-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4038-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4038-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4038-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4038-s{opacity:0;animation:ov4038-w 16s infinite}
.ov4038-c0{animation-delay:0s}
.ov4038-c1{animation-delay:4s}
.ov4038-c2{animation-delay:8s}
.ov4038-c3{animation-delay:12s}
@keyframes ov4038-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4038 *{animation:none!important}.ov4038-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [1, 1, 2, 2, 2, 3]
  return (
    <figure className="ov4038" aria-label="Each start of a new run marked, and values that start exactly one run are counted as contiguous">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov4038-b" x={22 + i * 48} y={48} width={40} height={34} rx={6} />
            <text className="ov4038-t" x={42 + i * 48} y={65}>{x}</text>
          </g>
        ))}
        <path className="ov4038-hi ov4038-s ov4038-c1" d="M46 40 L 46 46 M94 40 L 94 46 M190 40 L 190 46" strokeWidth={3} fill="none" />
        <text className="ov4038-d ov4038-s ov4038-c1" x={160} y={34}>run starts marked</text>
        <text className="ov4038-d ov4038-s ov4038-c2" x={160} y={104}>value 1 starts one run; value 2 starts one run; 3 starts one run</text>
        <text className="ov4038-cap ov4038-s ov4038-c0" x={160} y={146}>Scan the array for run starts</text>
        <text className="ov4038-cap ov4038-s ov4038-c1" x={160} y={146}>A value starting exactly one run is kept</text>
        <text className="ov4038-cap ov4038-s ov4038-c2" x={160} y={146}>Count the values that qualify</text>
        <text className="ov4038-cap ov4038-s ov4038-c3 ov4038-e" x={160} y={168}>Goal: number of qualifying values</text>
      </svg>
      <figcaption>Mark each place where a value starts a new run; values that start exactly one run are the ones whose copies sit together.</figcaption>
    </figure>
  )
}
