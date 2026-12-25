const css = `
.ov2829{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2829 .goal{color:var(--text-dim);font-size:12px}
.ov2829 .stack{display:grid;justify-items:center}
.ov2829 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2829 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2829 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2829 .take{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2829-take 9s infinite}
.ov2829 .skip{text-decoration:line-through;color:var(--text-dim);animation:ov2829-skip 9s infinite}
.ov2829 .s1{animation:ov2829-s1 9s infinite}
.ov2829 .s2{animation:ov2829-s2 9s infinite}
.ov2829 .s3{animation:ov2829-s3 9s infinite}
@keyframes ov2829-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2829-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2829-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2829-take{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2829-skip{0%,30%{opacity:1}40%,100%{opacity:.4}}
@media (prefers-reduced-motion: reduce){.ov2829 *{animation:none!important}.ov2829 .s2,.ov2829 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2829" role="img" aria-label="Taking the smallest positive values in order and skipping any whose partner is already taken">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Go through positive numbers from 1 upward</div>
        <div className="s2">Skip a number if its partner (summing to k) is already chosen</div>
        <div className="s3">Stop when n numbers are taken; sum them</div>
      </div>
      <div className="row"><span className="c take">1</span><span className="c take">2</span><span className="c skip">3</span><span className="c take">4</span></div>
      <div className="goal">Goal: the minimum sum of an array of n distinct positive numbers with no pair summing to k</div>
    </div>
  )
}
