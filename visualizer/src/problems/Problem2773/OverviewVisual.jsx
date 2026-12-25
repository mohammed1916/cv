const css = `
.ov2773{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2773 .goal{color:var(--text-dim);font-size:12px}
.ov2773 .stack{display:grid;justify-items:center}
.ov2773 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2773 svg{width:220px;height:130px}
.ov2773 line{stroke:var(--border);stroke-width:2}
.ov2773 line.link{stroke:var(--primary);stroke-dasharray:4 3;animation:ov2773-link 9s infinite}
.ov2773 circle{fill:var(--surface2);stroke:var(--border)}
.ov2773 .deep{fill:var(--primary-glow);stroke:var(--primary);animation:ov2773-deep 9s infinite}
.ov2773 text{fill:var(--text);font-size:10px;text-anchor:middle;dominant-baseline:middle}
.ov2773 .s1{animation:ov2773-s1 9s infinite}
.ov2773 .s2{animation:ov2773-s2 9s infinite}
.ov2773 .s3{animation:ov2773-s3 9s infinite}
@keyframes ov2773-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2773-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2773-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2773-link{0%,30%{opacity:.3}40%,100%{opacity:1}}
@keyframes ov2773-deep{0%,55%{opacity:.4}65%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2773 *{animation:none!important}.ov2773 .s2,.ov2773 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2773" role="img" aria-label="Walking the real child pointers of a special binary tree and reading the deepest depth">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Follow the child pointers from the root, ignoring the leaf chain</div>
        <div className="s2">Track the depth at each node on a stack</div>
        <div className="s3">The deepest node reached gives the height</div>
      </div>
      <svg viewBox="0 0 220 130">
        <line x1="110" y1="20" x2="60" y2="60" /><line x1="110" y1="20" x2="160" y2="60" />
        <line className="link" x1="60" y1="60" x2="40" y2="110" /><line x1="60" y1="60" x2="90" y2="110" />
        <circle cx="110" cy="20" r="12" /><text x="110" y="20">1</text>
        <circle cx="60" cy="60" r="12" /><text x="60" y="60">2</text>
        <circle cx="160" cy="60" r="12" /><text x="160" y="60">3</text>
        <circle className="deep" cx="40" cy="110" r="12" /><text x="40" y="110">4</text>
        <circle cx="90" cy="110" r="12" /><text x="90" y="110">5</text>
      </svg>
      <div className="goal">Goal: the number of nodes on the longest real path from the root</div>
    </div>
  )
}
