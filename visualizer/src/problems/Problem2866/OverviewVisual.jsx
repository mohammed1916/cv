const css = `
.ov2866{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2866 .goal{color:var(--text-dim);font-size:12px}
.ov2866 .stack{display:grid;justify-items:center}
.ov2866 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2866 .towers{display:flex;gap:4px;align-items:flex-end;height:90px}
.ov2866 .t{width:26px;background:var(--surface2);border:1px solid var(--border);border-radius:3px 3px 0 0;font-size:10px;text-align:center}
.ov2866 .ln{background:var(--primary-glow);border-color:var(--primary);animation:ov2866-ln 9s infinite}
.ov2866 .s1{animation:ov2866-s1 9s infinite}
.ov2866 .s2{animation:ov2866-s2 9s infinite}
.ov2866 .s3{animation:ov2866-s3 9s infinite}
@keyframes ov2866-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2866-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2866-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2866-ln{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2866 *{animation:none!important}.ov2866 .s2,.ov2866 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2866" role="img" aria-label="Sweeping left and right with monotonic stacks to find each tower's valid reach">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Sweep left to right, keeping a stack of candidate peaks</div>
        <div className="s2">Pop towers that can no longer be a peak; their reach is fixed by the stack</div>
        <div className="s3">Repeat from the right and combine the two sweeps for each peak</div>
      </div>
      <div className="towers"><div className="t" style={{height: 30}}>3</div><div className="t ln" style={{height: 50}}>5</div><div className="t" style={{height: 80}}>5</div><div className="t" style={{height: 40}}>4</div><div className="t" style={{height: 20}}>2</div></div>
      <div className="goal">Goal: the largest sum of a valid mountain, built in one linear pass</div>
    </div>
  )
}
