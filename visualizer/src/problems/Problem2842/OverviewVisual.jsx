const css = `
.ov2842{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2842 .goal{color:var(--text-dim);font-size:12px}
.ov2842 .stack{display:grid;justify-items:center}
.ov2842 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2842 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2842 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2842 .top{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2842-top 9s infinite}
.ov2842 .s1{animation:ov2842-s1 9s infinite}
.ov2842 .s2{animation:ov2842-s2 9s infinite}
.ov2842 .s3{animation:ov2842-s3 9s infinite}
@keyframes ov2842-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2842-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2842-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2842-top{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2842 *{animation:none!important}.ov2842 .s2,.ov2842 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2842" role="img" aria-label="Choosing the k most frequent letters and counting index picks that reach the maximum beauty">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Count how often each letter occurs</div>
        <div className="s2">The maximum beauty uses the k letters with the largest counts</div>
        <div className="s3">Count the ways to pick one index from each chosen letter, modulo 1e9+7</div>
      </div>
      <div className="row"><span className="c top">a × 3</span><span className="c top">b × 2</span><span className="c">c × 1</span></div>
      <div className="goal">Goal: the number of k-length subsequences with maximum beauty</div>
    </div>
  )
}
