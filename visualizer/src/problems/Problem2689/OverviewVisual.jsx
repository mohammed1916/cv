const css = `
.ov2689{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2689 .goal{color:var(--text-dim);font-size:12px}
.ov2689 .stack{display:grid;justify-items:center}
.ov2689 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2689 .tree{width:260px;height:130px}
.ov2689 .tree line{stroke:var(--border);stroke-width:2}
.ov2689 .tree circle{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.ov2689 .tree text{fill:var(--text);font-size:11px;text-anchor:middle;dominant-baseline:middle}
.ov2689 .walk{fill:var(--primary);opacity:0;animation:ov2689-walk 9s infinite}
.ov2689 .w1{animation-delay:0s}
.ov2689 .w2{animation-delay:1.5s}
.ov2689 .w3{animation-delay:3s}
.ov2689 .s1{animation:ov2689-s1 9s infinite}
.ov2689 .s2{animation:ov2689-s2 9s infinite}
.ov2689 .s3{animation:ov2689-s3 9s infinite}
@keyframes ov2689-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2689-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2689-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2689-walk{0%{opacity:0}5%,25%{opacity:1}30%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov2689 *{animation:none!important}.ov2689 .s2,.ov2689 .s3{display:none}.ov2689 .walk{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2689" role="img" aria-label="Walking down a rope tree to locate the kth character">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each rope node stores the length of its left part</div>
        <div className="s2">Compare k with the left length: go left, or subtract and go right</div>
        <div className="s3">Stop at a leaf: the character is inside that small string</div>
      </div>
      <svg className="tree" viewBox="0 0 260 130">
        <line x1="130" y1="22" x2="70" y2="66" /><line x1="130" y1="22" x2="190" y2="66" />
        <line x1="70" y1="66" x2="40" y2="110" /><line x1="70" y1="66" x2="100" y2="110" />
        <circle cx="130" cy="22" r="16" /><circle cx="70" cy="66" r="16" /><circle cx="190" cy="66" r="16" />
        <circle cx="40" cy="110" r="14" /><circle cx="100" cy="110" r="14" />
        <text x="130" y="22">9</text><text x="70" y="66">4</text><text x="190" y="66">5</text><text x="40" y="110">a</text><text x="100" y="110">b</text>
        <circle className="walk w1" cx="130" cy="22" r="20" /><circle className="walk w2" cx="70" cy="66" r="20" /><circle className="walk w3" cx="40" cy="110" r="18" />
      </svg>
      <div className="goal">Goal: find the character at index k without building the full string</div>
    </div>
  )
}
