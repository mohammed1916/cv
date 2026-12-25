const css = `
.ov2765{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2765 .goal{color:var(--text-dim);font-size:12px}
.ov2765 .stack{display:grid;justify-items:center}
.ov2765 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2765 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2765 .n{width:34px;padding:4px 0;text-align:center;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2765 .alt{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2765-alt 9s infinite}
.ov2765 .s1{animation:ov2765-s1 9s infinite}
.ov2765 .s2{animation:ov2765-s2 9s infinite}
.ov2765 .s3{animation:ov2765-s3 9s infinite}
@keyframes ov2765-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2765-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2765-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2765-alt{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2765 *{animation:none!important}.ov2765 .s2,.ov2765 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2765" role="img" aria-label="Following a rise of one and then alternating one-step rises and falls from each start">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">A valid run starts with a rise of exactly 1</div>
        <div className="s2">Then each step alternates: +1, −1, +1, ...</div>
        <div className="s3">Extend each start while the pattern holds; keep the longest</div>
      </div>
      <div className="row"><span className="n alt">2</span><span className="n alt">3</span><span className="n alt">2</span><span className="n alt">3</span><span className="n">6</span></div>
      <div className="goal">Goal: the length of the longest alternating subarray, or -1</div>
    </div>
  )
}
