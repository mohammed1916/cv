const CSS = `
.ov3879{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3879 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3879-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3879-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3879-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3879-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3879-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3879-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3879-s{opacity:0;animation:ov3879-w 16s infinite}
.ov3879-c0{animation-delay:0s}
.ov3879-c1{animation-delay:4s}
.ov3879-c2{animation-delay:8s}
.ov3879-c3{animation-delay:12s}
@keyframes ov3879-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3879 *{animation:none!important}.ov3879-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3879" aria-label="Binary tree paths grown from each node, refusing any path that repeats a value">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 190" role="img" aria-hidden="true">
        <path className="ov3879-ln" d="M160 40 L100 90 M160 40 L230 90 M100 90 L60 140" />
        <circle className="ov3879-b" cx={160} cy={40} r={18} /><text className="ov3879-t" x={160} y={40}>5</text>
        <circle className="ov3879-b" cx={100} cy={90} r={18} /><text className="ov3879-t" x={100} y={90}>3</text>
        <circle className="ov3879-b" cx={230} cy={90} r={18} /><text className="ov3879-t" x={230} y={90}>8</text>
        <circle className="ov3879-b" cx={60} cy={140} r={18} /><text className="ov3879-t" x={60} y={140}>5</text>
        <path className="ov3879-hi ov3879-s ov3879-c0" d="M160 40 L230 90" stroke="var(--primary)" strokeWidth={4} fill="none" />
        <g className="ov3879-s ov3879-c1"><path className="ov3879-hi" d="M230 90 L160 40 L100 90" strokeWidth={4} fill="none" stroke="var(--primary)" /></g>
        <g className="ov3879-s ov3879-c2"><circle className="ov3879-hi" cx={60} cy={140} r={18} /><text className="ov3879-d" x={60} y={172}>repeated 5: path refused</text></g>
        <g className="ov3879-s ov3879-c3"><path className="ov3879-hi" d="M230 90 L160 40 L100 90" stroke="var(--primary)" strokeWidth={4} fill="none" /><text className="ov3879-d" x={250} y={172}>8+5+3=16</text></g>
        <text className="ov3879-cap ov3879-s ov3879-c0" x={160} y={184}>Path 8 to 5 to 3 grows from the root</text>
      </svg>
      <figcaption>Goal: the largest path sum whose node values never repeat.</figcaption>
    </figure>
  )
}
