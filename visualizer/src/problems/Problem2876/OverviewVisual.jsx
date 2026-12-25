const css = `
.ov2876{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2876 .goal{color:var(--text-dim);font-size:12px}
.ov2876 .stack{display:grid;justify-items:center}
.ov2876 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2876 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2876 .n{width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:50%;background:var(--surface2)}
.ov2876 .cyc{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2876-cyc 9s infinite}
.ov2876 .s1{animation:ov2876-s1 9s infinite}
.ov2876 .s2{animation:ov2876-s2 9s infinite}
.ov2876 .s3{animation:ov2876-s3 9s infinite}
@keyframes ov2876-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2876-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2876-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2876-cyc{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2876 *{animation:none!important}.ov2876 .s2,.ov2876 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2876" role="img" aria-label="Following each node's single outgoing edge and reusing answers on cycles and tails">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each node has exactly one outgoing edge</div>
        <div className="s2">A walk either ends in a cycle or reaches an already answered node</div>
        <div className="s3">Cycle members share the cycle length; tail nodes add one per step</div>
      </div>
      <div className="row"><span className="n cyc">1</span><span>→</span><span className="n">2</span><span>→</span><span className="n cyc">0</span><span>→</span><span className="n cyc">1</span></div>
      <div className="goal">Goal: the number of distinct nodes visited from each start</div>
    </div>
  )
}
