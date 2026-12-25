const css = `
.ov2780{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2780 .goal{color:var(--text-dim);font-size:12px}
.ov2780 .stack{display:grid;justify-items:center}
.ov2780 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2780 .row{display:flex;gap:4px;align-items:center;font-size:13px;font-family:monospace}
.ov2780 .c{width:24px;padding:3px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2780 .split{width:3px;height:30px;background:var(--primary);animation:ov2780-split 9s ease-in-out infinite}
.ov2780 .s1{animation:ov2780-s1 9s infinite}
.ov2780 .s2{animation:ov2780-s2 9s infinite}
.ov2780 .s3{animation:ov2780-s3 9s infinite}
@keyframes ov2780-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2780-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2780-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2780-split{0%,100%{transform:translateX(0)}50%{transform:translateX(60px)}}
@media (prefers-reduced-motion: reduce){.ov2780 *{animation:none!important}.ov2780 .s2,.ov2780 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2780" role="img" aria-label="Moving a split point across the array and checking the dominant value on both sides">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Find the dominant value: the one that is a strict majority of the whole array</div>
        <div className="s2">Move the split right; both sides must still hold a majority of that value</div>
        <div className="s3">The first valid split index is the answer</div>
      </div>
      <div className="row"><span className="c">2</span><span className="c">2</span><span className="split" /><span className="c">2</span><span className="c">1</span></div>
      <div className="goal">Goal: the smallest index where both sides share the dominant value as majority</div>
    </div>
  )
}
