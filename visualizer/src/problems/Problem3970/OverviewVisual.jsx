const CSS = `
.ov3970{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3970 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3970-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3970-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3970-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3970-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3970-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3970-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3970-s{opacity:0;animation:ov3970-w 16s infinite}
.ov3970-c0{animation-delay:0s}
.ov3970-c1{animation-delay:4s}
.ov3970-c2{animation-delay:8s}
.ov3970-c3{animation-delay:12s}
@keyframes ov3970-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3970 *{animation:none!important}.ov3970-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const v = ['a', 'a', 'b', 'c']
  return (
    <figure className="ov3970" aria-label="A directed route through labelled vertices where no letter repeats more than k times in a row, tracking run length">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {v.map((x, i) => (
          <g key={i}>
            <circle className="ov3970-b" cx={50 + i * 70} cy={70} r={18} />
            <text className="ov3970-t" x={50 + i * 70} y={70}>{x}</text>
          </g>
        ))}
        <path className="ov3970-ln" d="M68 70 L 122 70 M138 70 L 192 70 M208 70 L 262 70" />
        <text className="ov3970-d ov3970-s ov3970-c1" x={100} y={44}>run a x2 (k = 2 allowed)</text>
        <text className="ov3970-d ov3970-s ov3970-c2" x={170} y={118}>a third a in a row would break the rule</text>
        <text className="ov3970-cap ov3970-s ov3970-c0" x={160} y={150}>Directed edges move along the route</text>
        <text className="ov3970-cap ov3970-s ov3970-c1" x={160} y={150}>Track the current run of equal letters</text>
        <text className="ov3970-cap ov3970-s ov3970-c2" x={160} y={150}>Reject steps that exceed k in a row</text>
        <text className="ov3970-cap ov3970-s ov3970-c3 ov3970-e" x={160} y={172}>Goal: cheapest valid route to the target</text>
      </svg>
      <figcaption>Find the cheapest directed route whose vertex labels never repeat the same letter more than k times in a row. Track the current run length alongside each vertex.</figcaption>
    </figure>
  )
}
