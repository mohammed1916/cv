const CSS = `
.ov3974{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3974 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3974-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3974-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3974-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3974-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3974-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3974-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3974-s{opacity:0;animation:ov3974-w 16s infinite}
.ov3974-c0{animation-delay:0s}
.ov3974-c1{animation-delay:4s}
.ov3974-c2{animation-delay:8s}
.ov3974-c3{animation-delay:12s}
@keyframes ov3974-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3974 *{animation:none!important}.ov3974-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [2, 9, 5, 7]
  const m = [4, 1, 3, 2]
  return (
    <figure className="ov3974" aria-label="Largest values paired with largest multipliers, so the selection earns as much as possible">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3974-b" x={30 + i * 70} y={34} width={50} height={32} rx={6} />
            <text className="ov3974-t" x={55 + i * 70} y={50}>{'v ' + x}</text>
            <text className="ov3974-d" x={55 + i * 70} y={82}>{'m ' + m[i]}</text>
          </g>
        ))}
        <path className="ov3974-hi ov3974-s ov3974-c1" d="M55 96 L 125 96" strokeWidth={2} fill="none" />
        <text className="ov3974-d ov3974-s ov3974-c1" x={160} y={112}>largest value 9 meets largest multiplier 4</text>
        <text className="ov3974-d ov3974-s ov3974-c2" x={160} y={128}>sum over the k chosen pairs</text>
        <text className="ov3974-cap ov3974-s ov3974-c0" x={160} y={160}>Take the k largest values</text>
        <text className="ov3974-cap ov3974-s ov3974-c1" x={160} y={160}>Pair the largest with the largest multiplier</text>
        <text className="ov3974-cap ov3974-s ov3974-c2" x={160} y={160}>Add the products</text>
        <text className="ov3974-cap ov3974-s ov3974-c3 ov3974-e" x={160} y={176}>Goal: the maximum total of the k selected elements</text>
      </svg>
      <figcaption>Take the k largest values and pair the largest with the largest multiplier, so every selection earns as much as possible.</figcaption>
    </figure>
  )
}
