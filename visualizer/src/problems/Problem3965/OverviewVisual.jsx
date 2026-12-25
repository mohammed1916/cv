const CSS = `
.ov3965{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3965 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3965-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3965-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3965-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3965-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3965-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3965-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3965-s{opacity:0;animation:ov3965-w 16s infinite}
.ov3965-c0{animation-delay:0s}
.ov3965-c1{animation-delay:4s}
.ov3965-c2{animation-delay:8s}
.ov3965-c3{animation-delay:12s}
@keyframes ov3965-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3965 *{animation:none!important}.ov3965-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3965" aria-label="Tasks in a tree finish from the leaves upward; each parent starts after its latest child and adds its own duration">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 190" role="img" aria-hidden="true">
        <path className="ov3965-ln" d="M160 30 L90 80 M160 30 L230 80" />
        <circle className="ov3965-b" cx={160} cy={30} r={16} /><text className="ov3965-t" x={160} y={30}>root</text>
        <circle className="ov3965-b" cx={90} cy={80} r={16} /><text className="ov3965-t" x={90} y={80}>A</text>
        <circle className="ov3965-b" cx={230} cy={80} r={16} /><text className="ov3965-t" x={230} y={80}>B</text>
        <g className="ov3965-s ov3965-c0"><circle className="ov3965-hi" cx={90} cy={80} r={16} /><text className="ov3965-d" x={90} y={106}>leaf finishes at 3</text></g>
        <g className="ov3965-s ov3965-c1"><circle className="ov3965-hi" cx={230} cy={80} r={16} /><text className="ov3965-d" x={230} y={106}>leaf finishes at 5</text></g>
        <g className="ov3965-s ov3965-c2"><circle className="ov3965-hi" cx={160} cy={30} r={16} /><text className="ov3965-d" x={160} y={58}>root: latest child 5 plus own duration 2 = 7</text></g>
        <text className="ov3965-cap ov3965-s ov3965-c0" x={160} y={160}>Leaves finish after their own duration</text>
        <text className="ov3965-cap ov3965-s ov3965-c1" x={160} y={160}>Children finish before their parent</text>
        <text className="ov3965-cap ov3965-s ov3965-c2" x={160} y={160}>Parent uses earliest and latest child finish</text>
        <text className="ov3965-cap ov3965-s ov3965-c3 ov3965-e" x={160} y={180}>Goal: the finish time of the root</text>
      </svg>
      <figcaption>Tasks form a tree. Leaves finish after their own duration, and each parent finishes from the earliest and latest child finish plus its own duration. Work from the leaves up to the root.</figcaption>
    </figure>
  )
}
