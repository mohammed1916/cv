const css = `
.ov2834{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2834 .goal{color:var(--text-dim);font-size:12px}
.ov2834 .stack{display:grid;justify-items:center}
.ov2834 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2834 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2834 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2834 .take{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2834-take 9s infinite}
.ov2834 .skip{text-decoration:line-through;color:var(--text-dim);animation:ov2834-skip 9s infinite}
.ov2834 .s1{animation:ov2834-s1 9s infinite}
.ov2834 .s2{animation:ov2834-s2 9s infinite}
.ov2834 .s3{animation:ov2834-s3 9s infinite}
@keyframes ov2834-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2834-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2834-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2834-take{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2834-skip{0%,30%{opacity:1}40%,100%{opacity:.4}}
@media (prefers-reduced-motion: reduce){.ov2834 *{animation:none!important}.ov2834 .s2,.ov2834 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2834" role="img" aria-label="Greedily taking the smallest positive values, skipping any whose partner is already taken">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Take positive values from 1 upward</div>
        <div className="s2">A value whose partner (target minus value) is already chosen is skipped</div>
        <div className="s3">Sum the first n values taken</div>
      </div>
      <div className="row"><span className="c take">1</span><span className="c take">2</span><span className="c skip">3</span><span className="c take">4</span></div>
      <div className="goal">Goal: the minimum sum of n distinct positive integers with no pair summing to the target</div>
    </div>
  )
}
