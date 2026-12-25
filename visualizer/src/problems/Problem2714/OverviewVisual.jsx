const css = `
.ov2714{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2714 .goal{color:var(--text-dim);font-size:12px}
.ov2714 .stack{display:grid;justify-items:center}
.ov2714 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2714 .table{display:grid;grid-template-columns:repeat(3,70px);gap:4px;font-size:12px;text-align:center}
.ov2714 .table span{padding:4px 0;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2714 .best{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2714-best 9s infinite}
.ov2714 .s1{animation:ov2714-s1 9s infinite}
.ov2714 .s2{animation:ov2714-s2 9s infinite}
.ov2714 .s3{animation:ov2714-s3 9s infinite}
@keyframes ov2714-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2714-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2714-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2714-best{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2714 *{animation:none!important}.ov2714 .s2,.ov2714 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2714" role="img" aria-label="Settling states of node and free hops used in order of cost">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">A state is a node plus the free hops already used</div>
        <div className="s2">Settle the cheapest state first, then relax each edge to paid or free</div>
        <div className="s3">The first time the target is settled, its cost is the answer</div>
      </div>
      <div className="table"><span>node · hops 0</span><span>node · hops 1</span><span>target · k</span><span className="best">3</span><span>5</span><span className="best">4</span></div>
      <div className="goal">Goal: the least cost path to the target using at most k free edges</div>
    </div>
  )
}
