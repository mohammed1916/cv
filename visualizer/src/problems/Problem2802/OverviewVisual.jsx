const css = `
.ov2802{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2802 .goal{color:var(--text-dim);font-size:12px}
.ov2802 .stack{display:grid;justify-items:center}
.ov2802 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2802 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2802 .c{width:26px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2802 .bit{color:var(--primary);font-weight:600;animation:ov2802-bit 9s infinite}
.ov2802 .s1{animation:ov2802-s1 9s infinite}
.ov2802 .s2{animation:ov2802-s2 9s infinite}
.ov2802 .s3{animation:ov2802-s3 9s infinite}
@keyframes ov2802-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2802-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2802-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2802-bit{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2802 *{animation:none!important}.ov2802 .s2,.ov2802 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2802" role="img" aria-label="Writing k+1 in binary and mapping each bit to a digit of the lucky sequence">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Lucky numbers ordered numerically follow a binary counter</div>
        <div className="s2">Write k + 1 in binary, dropping the leading 1</div>
        <div className="s3">Map each 0 to 4 and each 1 to 7 to read the answer</div>
      </div>
      <div className="row"><span className="c">0</span><span className="c bit">1</span><span className="c">1</span><span>→ 4 7 7</span></div>
      <div className="goal">Goal: the k-th lucky number made only of 4 and 7</div>
    </div>
  )
}
