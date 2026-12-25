const css = `
.ov2770{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2770 .goal{color:var(--text-dim);font-size:12px}
.ov2770 .stack{display:grid;justify-items:center}
.ov2770 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2770 .row{display:flex;gap:6px;align-items:flex-end;font-size:12px}
.ov2770 .c{width:34px;text-align:center;border:1px solid var(--border);border-radius:4px 4px 0 0;background:var(--surface2)}
.ov2770 .best{border-color:var(--primary);background:var(--primary-glow);color:var(--primary);font-weight:600;animation:ov2770-best 9s infinite}
.ov2770 .s1{animation:ov2770-s1 9s infinite}
.ov2770 .s2{animation:ov2770-s2 9s infinite}
.ov2770 .s3{animation:ov2770-s3 9s infinite}
@keyframes ov2770-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2770-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2770-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2770-best{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2770 *{animation:none!important}.ov2770 .s2,.ov2770 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2770" role="img" aria-label="Best jump count reaching each index within an allowed difference">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Index 0 starts with 0 jumps</div>
        <div className="s2">Each index takes the most jumps from any earlier reachable index within the allowed difference</div>
        <div className="s3">Unreachable indices stay out; the last index's value is the answer</div>
      </div>
      <div className="row"><span className="c" style={{height: 22}}>0</span><span className="c best" style={{height: 40}}>2</span><span className="c" style={{height: 30}}>1</span><span className="c best" style={{height: 56}}>3</span></div>
      <div className="goal">Goal: the most jumps from index 0 to the last index, or -1</div>
    </div>
  )
}
