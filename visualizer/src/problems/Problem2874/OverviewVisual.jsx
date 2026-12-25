const css = `
.ov2874{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2874 .goal{color:var(--text-dim);font-size:12px}
.ov2874 .stack{display:grid;justify-items:center}
.ov2874 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2874 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2874 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2874 .best{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2874-best 9s infinite}
.ov2874 .s1{animation:ov2874-s1 9s infinite}
.ov2874 .s2{animation:ov2874-s2 9s infinite}
.ov2874 .s3{animation:ov2874-s3 9s infinite}
@keyframes ov2874-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2874-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2874-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2874-best{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2874 *{animation:none!important}.ov2874 .s2,.ov2874 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2874" role="img" aria-label="Scanning from the middle outward with the largest value so far on each side">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Fix the middle index j</div>
        <div className="s2">Track the largest value before j and the largest value after it</div>
        <div className="s3">Score the triple (i, j, k) as (left − middle) times right</div>
      </div>
      <div className="row"><span className="c best">left 12</span><span className="c">middle 5</span><span className="c best">right 9</span><span>→ 63</span></div>
      <div className="goal">Goal: the largest triple value over ordered indices</div>
    </div>
  )
}
