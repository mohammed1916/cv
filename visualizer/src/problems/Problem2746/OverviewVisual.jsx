const css = `
.ov2746{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2746 .goal{color:var(--text-dim);font-size:12px}
.ov2746 .stack{display:grid;justify-items:center}
.ov2746 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2746 .row{display:flex;gap:6px;font-size:13px;font-family:monospace;align-items:center}
.ov2746 .w{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2746 .join{color:var(--primary);font-weight:600;animation:ov2746-join 9s infinite}
.ov2746 .s1{animation:ov2746-s1 9s infinite}
.ov2746 .s2{animation:ov2746-s2 9s infinite}
.ov2746 .s3{animation:ov2746-s3 9s infinite}
@keyframes ov2746-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2746-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2746-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2746-join{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2746 *{animation:none!important}.ov2746 .s2,.ov2746 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2746" role="img" aria-label="Joining words on either side, keeping the shortest result for each first and last letter">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start with the first word as the running string</div>
        <div className="s2">Each next word joins on the left or the right, dropping a shared overlap letter when it helps</div>
        <div className="s3">Keep the shortest result for every first and last letter pair</div>
      </div>
      <div className="row"><span className="w">ab</span><span className="join">+ bc</span><span className="w">abc</span></div>
      <div className="goal">Goal: the shortest string after joining every word</div>
    </div>
  )
}
