const CSS = `
.ov3902{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3902 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3902-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3902-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3902-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3902-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3902-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3902-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3902-s{opacity:0;animation:ov3902-w 16s infinite}
.ov3902-c0{animation-delay:0s}
.ov3902-c1{animation-delay:4s}
.ov3902-c2{animation-delay:8s}
.ov3902-c3{animation-delay:12s}
@keyframes ov3902-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3902 *{animation:none!important}.ov3902-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3902" aria-label="Binary tree levels summed in alternating directions, stopping at a missing child">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 190" role="img" aria-hidden="true">
        <path className="ov3902-ln" d="M160 30 L90 80 M160 30 L230 80 M90 80 L60 130 M90 80 L120 130 M230 80 L260 130" />
        <circle className="ov3902-b" cx={160} cy={30} r={16} /><text className="ov3902-t" x={160} y={30}>4</text>
        <circle className="ov3902-b" cx={90} cy={80} r={16} /><text className="ov3902-t" x={90} y={80}>1</text>
        <circle className="ov3902-b" cx={230} cy={80} r={16} /><text className="ov3902-t" x={230} y={80}>7</text>
        <circle className="ov3902-b" cx={60} cy={130} r={16} /><text className="ov3902-t" x={60} y={130}>2</text>
        <circle className="ov3902-b" cx={120} cy={130} r={16} /><text className="ov3902-t" x={120} y={130}>3</text>
        <circle className="ov3902-b" cx={260} cy={130} r={16} /><text className="ov3902-t" x={260} y={130}>9</text>
        <rect className="ov3902-hi ov3902-s ov3902-c0" x={140} y={12} width={40} height={36} rx={18} />
        <g className="ov3902-s ov3902-c1"><path className="ov3902-hi" d="M230 80 L 90 80" fill="none" strokeWidth={3} stroke="var(--primary)" /></g>
        <g className="ov3902-s ov3902-c2"><path className="ov3902-ln" d="M120 130 L 150 150" strokeDasharray="3 3" /><text className="ov3902-d" x={160} y={166}>no child there: stop</text></g>
        <text className="ov3902-cap ov3902-s ov3902-c0" x={160} y={184}>Level 1 is read first, left to right side</text>
        <text className="ov3902-cap ov3902-s ov3902-c1" x={160} y={184}>Level 2 is read right to left (alternating)</text>
        <text className="ov3902-cap ov3902-s ov3902-c2" x={160} y={184}>A missing child in that direction ends the sum</text>
        <text className="ov3902-cap ov3902-s ov3902-c3 ov3902-e" x={160} y={184}>Goal: the sum of each level read in turn</text>
      </svg>
      <figcaption>Sum each level in alternating directions, stopping at the first node that lacks the child that direction needs.</figcaption>
    </figure>
  )
}
