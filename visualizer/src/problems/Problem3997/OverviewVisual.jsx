const CSS = `
.ov3997{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3997 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3997-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3997-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3997-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3997-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3997-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3997-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3997-s{opacity:0;animation:ov3997-w 16s infinite}
.ov3997-c0{animation-delay:0s}
.ov3997-c1{animation-delay:4s}
.ov3997-c2{animation-delay:8s}
.ov3997-c3{animation-delay:12s}
@keyframes ov3997-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3997 *{animation:none!important}.ov3997-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3997" aria-label="Complete binary tree worked from the leaves up, marking a node dominant when its value equals its subtree maximum">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <path className="ov3997-ln" d="M160 26 L100 72 M160 26 L220 72 M100 72 L76 120 M100 72 L124 120 M220 72 L196 120 M220 72 L244 120" />
        <circle className="ov3997-b" cx={160} cy={26} r={14} /><text className="ov3997-t" x={160} y={26}>5</text>
        <circle className="ov3997-b" cx={100} cy={72} r={14} /><text className="ov3997-t" x={100} y={72}>3</text>
        <circle className="ov3997-b" cx={220} cy={72} r={14} /><text className="ov3997-t" x={220} y={72}>7</text>
        <circle className="ov3997-b" cx={76} cy={120} r={14} /><text className="ov3997-t" x={76} y={120}>1</text>
        <circle className="ov3997-b" cx={124} cy={120} r={14} /><text className="ov3997-t" x={124} y={120}>4</text>
        <circle className="ov3997-b" cx={196} cy={120} r={14} /><text className="ov3997-t" x={196} y={120}>8</text>
        <circle className="ov3997-b" cx={244} cy={120} r={14} /><text className="ov3997-t" x={244} y={120}>2</text>
        <circle className="ov3997-hi ov3997-s ov3997-c1" cx={220} cy={72} r={16} />
        <text className="ov3997-d ov3997-s ov3997-c1" x={260} y={80}>7 is not its subtree max 8</text>
        <circle className="ov3997-hi ov3997-s ov3997-c2" cx={196} cy={120} r={16} />
        <text className="ov3997-d ov3997-s ov3997-c2" x={160} y={168}>8 equals its own subtree max: dominant</text>
        <text className="ov3997-cap ov3997-s ov3997-c0" x={160} y={148}>Start at the leaves; each leaf is its own max</text>
      </svg>
      <figcaption>Work up a complete binary tree from its leaves. Each node carries the largest value in its subtree, and a node is dominant when its own value already equals that largest value.</figcaption>
    </figure>
  )
}
