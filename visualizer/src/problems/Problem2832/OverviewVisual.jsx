const css = `
.ov2832{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2832 .goal{color:var(--text-dim);font-size:12px}
.ov2832 .stack{display:grid;justify-items:center}
.ov2832 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2832 .row{display:flex;gap:6px;align-items:flex-end;font-size:12px}
.ov2832 .c{width:30px;text-align:center;border:1px solid var(--border);border-radius:4px 4px 0 0;background:var(--surface2)}
.ov2832 .mark{border-color:var(--primary);background:var(--primary-glow);color:var(--primary);font-weight:600;animation:ov2832-mark 9s infinite}
.ov2832 .s1{animation:ov2832-s1 9s infinite}
.ov2832 .s2{animation:ov2832-s2 9s infinite}
.ov2832 .s3{animation:ov2832-s3 9s infinite}
@keyframes ov2832-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2832-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2832-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2832-mark{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2832 *{animation:none!important}.ov2832 .s2,.ov2832 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2832" role="img" aria-label="Two monotonic-stack sweeps finding the nearest greater value on each side of each element">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Sweep left with a stack to find the nearest greater value</div>
        <div className="s2">Sweep right the same way for the other side</div>
        <div className="s3">Each element's range is the gap between those two boundaries</div>
      </div>
      <div className="row"><span className="c" style={{height: 30}}>2</span><span className="c mark" style={{height: 60}}>5</span><span className="c" style={{height: 40}}>3</span><span className="c" style={{height: 70}}>7</span></div>
      <div className="goal">Goal: for each element, the range where it is the maximum</div>
    </div>
  )
}
