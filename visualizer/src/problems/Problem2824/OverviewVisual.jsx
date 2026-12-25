const css = `
.ov2824{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2824 .goal{color:var(--text-dim);font-size:12px}
.ov2824 .stack{display:grid;justify-items:center}
.ov2824 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2824 .row{display:flex;gap:6px;align-items:center;font-size:13px}
.ov2824 .c{width:30px;padding:4px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2824 .lo{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2824-lo 9s steps(3,end) infinite}
.ov2824 .hi{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2824-hi 9s steps(3,end) infinite}
.ov2824 .s1{animation:ov2824-s1 9s infinite}
.ov2824 .s2{animation:ov2824-s2 9s infinite}
.ov2824 .s3{animation:ov2824-s3 9s infinite}
@keyframes ov2824-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2824-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2824-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2824-lo{0%,100%{transform:translateX(0)}50%{transform:translateX(30px)}}
@keyframes ov2824-hi{0%,100%{transform:translateX(120px)}50%{transform:translateX(60px)}}
@media (prefers-reduced-motion: reduce){.ov2824 *{animation:none!important}.ov2824 .s2,.ov2824 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2824" role="img" aria-label="Two pointers moving inward over a sorted array, counting pairs with a small sum">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Sort the values, then put one pointer at each end</div>
        <div className="s2">If the pair sums below the target, every index between them pairs with the left end</div>
        <div className="s3">Otherwise move the right pointer inward</div>
      </div>
      <div className="row"><span className="c lo">1</span><span className="c">2</span><span className="c">4</span><span className="c hi">6</span></div>
      <div className="goal">Goal: the number of index pairs whose sum is below the target</div>
    </div>
  )
}
