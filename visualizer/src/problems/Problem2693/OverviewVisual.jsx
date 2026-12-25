const css = `
.ov2693{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2693 .goal{color:var(--text-dim);font-size:12px}
.ov2693 .stack{display:grid;justify-items:center}
.ov2693 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2693 .row{display:flex;gap:8px;align-items:center;font-size:12px}
.ov2693 .box{padding:6px 10px;border:1px solid var(--border);border-radius:6px;background:var(--surface2)}
.ov2693 .ctx{border-color:var(--primary);color:var(--primary);animation:ov2693-ctx 9s infinite}
.ov2693 .arg{animation:ov2693-arg 9s infinite}
.ov2693 .a2{animation-delay:-0.6s}
.ov2693 .s1{animation:ov2693-s1 9s infinite}
.ov2693 .s2{animation:ov2693-s2 9s infinite}
.ov2693 .s3{animation:ov2693-s3 9s infinite}
@keyframes ov2693-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2693-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2693-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2693-ctx{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2693-arg{0%,30%{transform:translateX(-14px);opacity:0}40%,100%{transform:translateX(0);opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2693 *{animation:none!important}.ov2693 .s2,.ov2693 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2693" role="img" aria-label="Calling a function with a chosen this and arguments">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Plain call: this has no object to point at</div>
        <div className="s2">Split the first argument (the context) from the rest</div>
        <div className="s3">Attach the function to the context, call it, then remove it</div>
      </div>
      <div className="row">
        <span className="box ctx">context {'{'} id: 7 {'}'}</span>
        <span className="box arg a1">arg 1</span>
        <span className="box arg a2">arg 2</span>
        <span className="box">fn.call(context, 1, 2)</span>
      </div>
      <div className="goal">Goal: this inside fn is the context, with the rest as parameters</div>
    </div>
  )
}
