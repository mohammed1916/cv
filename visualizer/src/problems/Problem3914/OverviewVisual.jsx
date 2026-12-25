const CSS = `
.ov3914{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3914 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3914-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3914-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3914-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3914-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3914-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3914-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3914-s{opacity:0;animation:ov3914-w 16s infinite}
.ov3914-c0{animation-delay:0s}
.ov3914-c1{animation-delay:4s}
.ov3914-c2{animation-delay:8s}
.ov3914-c3{animation-delay:12s}
@keyframes ov3914-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3914 *{animation:none!important}.ov3914-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = [5, 2, 4, 1]
  return (
    <figure className="ov3914" aria-label="Each adjacent drop is paid for by adding the drop to the whole suffix after it">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <rect className="ov3914-b" x={34 + i * 68} y={50} width={50} height={36} rx={6} />
            <text className="ov3914-t" x={59 + i * 68} y={68}>{x}</text>
          </g>
        ))}
        <path className="ov3914-hi ov3914-s ov3914-c1" d="M84 38 Q 100 26 118 38" fill="none" strokeWidth={2} />
        <text className="ov3914-d ov3914-s ov3914-c1" x={100} y={22}>drop 5 to 2 = 3</text>
        <rect className="ov3914-hi ov3914-s ov3914-c2" x={102} y={46} width={184} height={44} rx={8} />
        <text className="ov3914-d ov3914-s ov3914-c2" x={194} y={110}>add 3 to every value from this index onward</text>
        <text className="ov3914-cap ov3914-s ov3914-c0" x={160} y={150}>Compare each neighbouring pair</text>
        <text className="ov3914-cap ov3914-s ov3914-c1" x={160} y={150}>A drop costs its size, paid at the right end</text>
        <text className="ov3914-cap ov3914-s ov3914-c2" x={160} y={150}>Suffix increments lift the rest of the array</text>
        <text className="ov3914-cap ov3914-s ov3914-c3 ov3914-e" x={160} y={150}>Goal: the total increment cost</text>
      </svg>
      <figcaption>Pay for each adjacent drop and construct an optimal sequence of suffix increments.</figcaption>
    </figure>
  )
}
