const css = `
.ov2855{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2855 .goal{color:var(--text-dim);font-size:12px}
.ov2855 .stack{display:grid;justify-items:center}
.ov2855 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2855 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2855 .n{width:30px;height:28px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2855 .desc{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2855-desc 9s infinite}
.ov2855 .rot{animation:ov2855-rot 9s ease-in-out infinite}
.ov2855 .s1{animation:ov2855-s1 9s infinite}
.ov2855 .s2{animation:ov2855-s2 9s infinite}
.ov2855 .s3{animation:ov2855-s3 9s infinite}
@keyframes ov2855-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2855-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2855-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2855-desc{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2855-rot{0%,30%{transform:translateX(0)}60%,100%{transform:translateX(20px)}}
@media (prefers-reduced-motion: reduce){.ov2855 *{animation:none!important}.ov2855 .s2,.ov2855 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2855" role="img" aria-label="Finding the single descent that a right rotation must fix">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Scan for positions where a value is larger than the next one</div>
        <div className="s2">A sortable rotation has at most one such descent</div>
        <div className="s3">Right shifts needed = how far the array must rotate to start at the smallest value</div>
      </div>
      <div className="row"><span className="n">3</span><span className="n">4</span><span className="n desc">5</span><span className="n rot">1</span><span className="n">2</span></div>
      <div className="goal">Goal: the fewest right shifts that sort the array, or -1</div>
    </div>
  )
}
