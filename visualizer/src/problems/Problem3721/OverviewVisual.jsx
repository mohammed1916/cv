// Overview visual for Problem 3721: a looping picture of the task, with invented labels only.
const T = ["2","1","2","1","3"]
const INPUT = "integers"
const GOAL = "Longest balanced subarray, large input"

export default function OverviewVisual() {
  return (
    <div className="ov3721" role="img" aria-label={GOAL}>
      <style>{`
.ov3721{display:grid;gap:10px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3721 .in{justify-self:start;font-family:monospace;color:var(--text-dim);border:1px dashed var(--border);border-radius:6px;padding:2px 8px}
.ov3721 .stage{display:flex;justify-content:center;min-height:60px;align-items:center}
.ov3721 .goal{color:var(--primary);font-weight:600;text-align:center}
.ov3721 .chip{display:inline-flex;align-items:center;justify-content:center;min-width:36px;height:30px;padding:0 6px;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-family:monospace;font-size:12px;box-sizing:border-box}
.ov3721 .row{position:relative;display:flex}
.ov3721 .row .chip{flex:1;border-radius:0}
.ov3721 .hl{position:absolute;top:-3px;bottom:-3px;width:20.00%;border:2px solid var(--primary);border-radius:6px;animation:ov3721-sweep 3.85s linear infinite}
@keyframes ov3721-sweep{from{left:0%}to{left:80.00%}}
.ov3721 .col{display:flex;flex-direction:column-reverse;gap:6px;align-items:center}
.ov3721 .col .chip{min-width:80px}
.ov3721 .grid{display:grid;gap:6px;justify-content:center}
.ov3721 .tree{display:flex;flex-direction:column;gap:6px;align-items:center}
.ov3721 .lvl{display:flex;gap:10px;justify-content:center}
.ov3721 .arr{color:var(--text-dim)}
.ov3721 .dot{position:absolute;left:0;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:var(--primary);animation:ov3721-dot 3.85s linear infinite}
.ov3721 .row{position:relative}
@keyframes ov3721-dot{from{left:0%}to{left:95%}}
.ov3721 .col2{display:flex;flex-direction:column;gap:8px;align-items:center}
.ov3721 .mid{color:var(--text-dim);font-size:12px}
.ov3721 .piece{display:inline-block;padding:4px 8px;border-radius:6px;background:color-mix(in srgb,var(--primary) 18%,transparent);border:1px solid var(--primary);font-family:monospace;font-size:12px;animation:ov3721-split 3.85s ease-in-out infinite}
@keyframes ov3721-split{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes ov3721-push{0%{opacity:0;transform:translateY(-10px)}12%,70%{opacity:1;transform:none}85%,100%{opacity:.15;transform:none}}
.ov3721 .bar{display:flex;align-items:center;gap:8px;width:100%}
.ov3721 .bl{min-width:44px;font-family:monospace;font-size:12px;color:var(--text-dim)}
.ov3721 .bfill{display:block;height:10px;border-radius:5px;background:var(--primary)}
@keyframes ov3721-grow{0%{transform:scaleX(0)}60%,100%{transform:scaleX(1)}}
.ov3721 .bfill{transform-origin:left}
.ov3721 .zig{display:flex;align-items:flex-end;gap:8px;height:90px}
.ov3721 .zcol{display:flex;flex-direction:column;align-items:center;gap:4px;justify-content:flex-end;height:100%}
.ov3721 .zbar{display:block;width:18px;background:var(--primary);border-radius:4px;animation:ov3721-zig 3.85s ease-in-out infinite;transform-origin:bottom}
@keyframes ov3721-zig{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
@media (prefers-reduced-motion: reduce){.ov3721 *{animation:none!important}}
`}</style>
      <div className="in">{INPUT}</div>
      <div className="stage"><div className="row">{T.map((t, i) => <span key={i} className="chip">{t}</span>)}<span className="hl" /></div></div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
