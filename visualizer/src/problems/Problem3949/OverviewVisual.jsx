const CSS = `
.ov3949{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3949 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3949-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3949-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3949-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3949-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3949-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3949-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3949-s{opacity:0;animation:ov3949-w 16s infinite}
.ov3949-c0{animation-delay:0s}
.ov3949-c1{animation-delay:4s}
.ov3949-c2{animation-delay:8s}
.ov3949-c3{animation-delay:12s}
@keyframes ov3949-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3949 *{animation:none!important}.ov3949-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3949" aria-label="A rooted tree where inverting a node flips the sign of its whole subtree, with inverted nodes at least k edges apart">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <path className="ov3949-ln" d="M160 26 L90 74 M160 26 L230 74 M90 74 L60 120 M90 74 L120 120" />
        <circle className="ov3949-b" cx={160} cy={26} r={15} /><text className="ov3949-t" x={160} y={26}>0</text>
        <circle className="ov3949-b" cx={90} cy={74} r={15} /><text className="ov3949-t" x={90} y={74}>1</text>
        <circle className="ov3949-b" cx={230} cy={74} r={15} /><text className="ov3949-t" x={230} y={74}>2</text>
        <circle className="ov3949-b" cx={60} cy={120} r={15} /><text className="ov3949-t" x={60} y={120}>3</text>
        <circle className="ov3949-b" cx={120} cy={120} r={15} /><text className="ov3949-t" x={120} y={120}>4</text>
        <rect className="ov3949-hi ov3949-s ov3949-c1" x={36} y={96} width={110} height={50} rx={10} />
        <text className="ov3949-d ov3949-s ov3949-c1" x={160} y={166}>invert node 1: its subtree flips sign</text>
        <text className="ov3949-d ov3949-s ov3949-c2" x={250} y={120}>k apart rule</text>
        <text className="ov3949-cap ov3949-s ov3949-c0" x={160} y={178}>Tree rooted at node 0</text>
        <text className="ov3949-cap ov3949-s ov3949-c3 ov3949-e" x={160} y={150}>Goal: choose inverted nodes to maximise the total</text>
      </svg>
      <figcaption>In a tree rooted at node 0, inverting a node multiplies every value in its subtree by -1, and any two inverted nodes must be at least k edges apart.</figcaption>
    </figure>
  )
}
