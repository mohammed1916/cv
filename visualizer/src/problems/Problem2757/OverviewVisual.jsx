const css = `
.ov2757{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2757 .goal{color:var(--text-dim);font-size:12px}
.ov2757 .stack{display:grid;justify-items:center}
.ov2757 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2757 .ring{display:flex;gap:6px;font-size:12px}
.ov2757 .c{width:30px;height:30px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:50%;background:var(--surface2)}
.ov2757 .ptr{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2757-ptr 9s steps(4,end) infinite}
.ov2757 .s1{animation:ov2757-s1 9s infinite}
.ov2757 .s2{animation:ov2757-s2 9s infinite}
.ov2757 .s3{animation:ov2757-s3 9s infinite}
@keyframes ov2757-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2757-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2757-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2757-ptr{0%,100%{transform:translateX(0)}25%{transform:translateX(36px)}50%{transform:translateX(72px)}75%{transform:translateX(0)}}
@media (prefers-reduced-motion: reduce){.ov2757 *{animation:none!important}.ov2757 .s2,.ov2757 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2757" role="img" aria-label="A generator that moves around a circular array by signed jumps and yields each value">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">The first call yields the value at the start index</div>
        <div className="s2">Each later call takes a signed jump and wraps around the ring</div>
        <div className="s3">The landing cell's value is yielded for that call</div>
      </div>
      <div className="ring"><span className="c">a</span><span className="c">b</span><span className="c">c</span><span className="c ptr">d</span><span className="c">e</span></div>
      <div className="goal">Goal: each yielded value follows the signed jumps around the ring</div>
    </div>
  )
}
