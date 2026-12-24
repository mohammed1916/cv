// Overview visual for Problem 3851: a looping picture of the task, with invented labels only.
const T = ["u1","u2","u1"]
const INPUT = "requests in time"
const GOAL = "Keep requests within the limit"

export default function OverviewVisual() {
  return (
    <div className="ov3851" role="img" aria-label={GOAL}>
      <style>{`
.ov3851{display:grid;gap:10px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3851 .in{justify-self:start;font-family:monospace;color:var(--text-dim);border:1px dashed var(--border);border-radius:6px;padding:2px 8px}
.ov3851 .stage{display:flex;justify-content:center;min-height:60px;align-items:center}
.ov3851 .goal{color:var(--primary);font-weight:600;text-align:center}
.ov3851 .chip{display:inline-flex;align-items:center;justify-content:center;min-width:36px;height:30px;padding:0 6px;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-family:monospace;font-size:12px;box-sizing:border-box}
.ov3851 .row{position:relative;display:flex}
.ov3851 .row .chip{flex:1;border-radius:0}
.ov3851 .hl{position:absolute;top:-3px;bottom:-3px;width:33.33%;border:2px solid var(--primary);border-radius:6px;animation:ov3851-sweep 3.00s linear infinite}
@keyframes ov3851-sweep{from{left:0%}to{left:66.67%}}
.ov3851 .col{display:flex;flex-direction:column-reverse;gap:6px;align-items:center}
.ov3851 .col .chip{min-width:80px}
.ov3851 .grid{display:grid;gap:6px;justify-content:center}
.ov3851 .tree{display:flex;flex-direction:column;gap:6px;align-items:center}
.ov3851 .lvl{display:flex;gap:10px;justify-content:center}
.ov3851 .arr{color:var(--text-dim)}
.ov3851 .dot{position:absolute;left:0;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:var(--primary);animation:ov3851-dot 3.00s linear infinite}
.ov3851 .row{position:relative}
@keyframes ov3851-dot{from{left:0%}to{left:95%}}
.ov3851 .col2{display:flex;flex-direction:column;gap:8px;align-items:center}
.ov3851 .mid{color:var(--text-dim);font-size:12px}
.ov3851 .piece{display:inline-block;padding:4px 8px;border-radius:6px;background:color-mix(in srgb,var(--primary) 18%,transparent);border:1px solid var(--primary);font-family:monospace;font-size:12px;animation:ov3851-split 3.00s ease-in-out infinite}
@keyframes ov3851-split{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes ov3851-push{0%{opacity:0;transform:translateY(-10px)}12%,70%{opacity:1;transform:none}85%,100%{opacity:.15;transform:none}}
.ov3851 .bar{display:flex;align-items:center;gap:8px;width:100%}
.ov3851 .bl{min-width:44px;font-family:monospace;font-size:12px;color:var(--text-dim)}
.ov3851 .bfill{display:block;height:10px;border-radius:5px;background:var(--primary)}
@keyframes ov3851-grow{0%{transform:scaleX(0)}60%,100%{transform:scaleX(1)}}
.ov3851 .bfill{transform-origin:left}
.ov3851 .zig{display:flex;align-items:flex-end;gap:8px;height:90px}
.ov3851 .zcol{display:flex;flex-direction:column;align-items:center;gap:4px;justify-content:flex-end;height:100%}
.ov3851 .zbar{display:block;width:18px;background:var(--primary);border-radius:4px;animation:ov3851-zig 3.00s ease-in-out infinite;transform-origin:bottom}
@keyframes ov3851-zig{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
@media (prefers-reduced-motion: reduce){.ov3851 *{animation:none!important}}
`}</style>
      <div className="in">{INPUT}</div>
      <div className="stage"><div className="row">{T.map((t, i) => <span key={i} className="chip">{t}</span>)}<span className="hl" /></div></div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
