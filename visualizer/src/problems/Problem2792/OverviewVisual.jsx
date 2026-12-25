const css = `
.ov2792{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2792 .goal{color:var(--text-dim);font-size:12px}
.ov2792 .stack{display:grid;justify-items:center}
.ov2792 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2792 svg{width:220px;height:130px}
.ov2792 line{stroke:var(--border);stroke-width:2}
.ov2792 circle{fill:var(--surface2);stroke:var(--border)}
.ov2792 .great{fill:var(--primary-glow);stroke:var(--primary);animation:ov2792-great 9s infinite}
.ov2792 text{fill:var(--text);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.ov2792 .s1{animation:ov2792-s1 9s infinite}
.ov2792 .s2{animation:ov2792-s2 9s infinite}
.ov2792 .s3{animation:ov2792-s3 9s infinite}
@keyframes ov2792-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2792-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2792-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2792-great{0%,55%{opacity:.4}65%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2792 *{animation:none!important}.ov2792 .s2,.ov2792 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2792" role="img" aria-label="Bottom-up tree walk counting nodes whose subtree holds at least k smaller values">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Walk the tree from the leaves up</div>
        <div className="s2">Each node gathers the values below it and counts how many are smaller than itself</div>
        <div className="s3">A node is great enough when that tally reaches k</div>
      </div>
      <svg viewBox="0 0 220 130">
        <line x1="110" y1="20" x2="60" y2="60" /><line x1="110" y1="20" x2="160" y2="60" /><line x1="60" y1="60" x2="60" y2="110" />
        <circle className="great" cx="110" cy="20" r="14" /><text x="110" y="20">7</text>
        <circle cx="60" cy="60" r="14" /><text x="60" y="60">3</text>
        <circle cx="160" cy="60" r="14" /><text x="160" y="60">9</text>
        <circle cx="60" cy="110" r="14" /><text x="60" y="110">1</text>
      </svg>
      <div className="goal">Goal: the number of nodes that have at least k smaller values beneath them</div>
    </div>
  )
}
