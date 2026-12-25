const css = `
.ov2737{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2737 .goal{color:var(--text-dim);font-size:12px}
.ov2737 .stack{display:grid;justify-items:center}
.ov2737 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2737 svg{width:240px;height:120px}
.ov2737 line{stroke:var(--border);stroke-width:2}
.ov2737 circle{fill:var(--surface2);stroke:var(--border)}
.ov2737 .mk{fill:var(--primary);stroke:var(--primary)}
.ov2737 .wave{fill:var(--primary-glow);stroke:none;transform-box:fill-box;transform-origin:center;animation:ov2737-wave 9s ease-out infinite}
.ov2737 text{fill:var(--text);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.ov2737 .s1{animation:ov2737-s1 9s infinite}
.ov2737 .s2{animation:ov2737-s2 9s infinite}
.ov2737 .s3{animation:ov2737-s3 9s infinite}
@keyframes ov2737-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2737-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2737-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2737-wave{0%{transform:scale(.2);opacity:1}100%{transform:scale(1.6);opacity:0}}
@media (prefers-reduced-motion: reduce){.ov2737 *{animation:none!important}.ov2737 .s2,.ov2737 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2737" role="img" aria-label="Dijkstra expanding outward from the start until it settles a marked node">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start at the source node with distance 0</div>
        <div className="s2">Settle the nearest unsettled node, then relax its edges</div>
        <div className="s3">The first marked node settled gives the answer</div>
      </div>
      <svg viewBox="0 0 240 120">
        <circle className="wave" cx="40" cy="60" r="30" />
        <line x1="40" y1="60" x2="120" y2="30" /><line x1="40" y1="60" x2="120" y2="90" /><line x1="120" y1="30" x2="200" y2="60" />
        <circle cx="40" cy="60" r="14" /><text x="40" y="60">s</text>
        <circle cx="120" cy="30" r="14" /><text x="120" y="30">a</text>
        <circle cx="120" cy="90" r="14" /><text x="120" y="90">b</text>
        <circle className="mk" cx="200" cy="60" r="14" /><text x="200" y="60">m</text>
      </svg>
      <div className="goal">Goal: the distance from the source to the nearest marked node</div>
    </div>
  )
}
