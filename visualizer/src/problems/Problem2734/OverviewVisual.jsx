const css = `
.ov2734{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2734 .goal{color:var(--text-dim);font-size:12px}
.ov2734 .stack{display:grid;justify-items:center}
.ov2734 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2734 .str{display:flex;gap:4px;font-family:monospace;font-size:15px}
.ov2734 .c{width:24px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2734 .run{border-color:var(--primary);color:var(--primary);animation:ov2734-run 9s infinite}
.ov2734 .s1{animation:ov2734-s1 9s infinite}
.ov2734 .s2{animation:ov2734-s2 9s infinite}
.ov2734 .s3{animation:ov2734-s3 9s infinite}
@keyframes ov2734-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2734-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2734-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2734-run{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2734 *{animation:none!important}.ov2734 .s2,.ov2734 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2734" role="img" aria-label="Shifting the first non-a run back one letter to make the string smallest">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Skip the leading a's; they cannot get smaller</div>
        <div className="s2">Shift the first run of non-a letters back by one alphabet step</div>
        <div className="s3">Stop at the next a, since changing it would only raise a letter</div>
      </div>
      <div className="str"><span className="c">a</span><span className="c">a</span><span className="c run">c</span><span className="c run">b</span><span className="c">a</span></div>
      <div className="goal">Goal: the smallest string from one substring operation</div>
    </div>
  )
}
