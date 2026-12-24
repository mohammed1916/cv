// Overview visual for Problem 3830: a looping picture of the task, with invented labels only.
const T = ["1","3","2","5","4"]
const INPUT = "integers"
const GOAL = "Longest alternating after one removal"

export default function OverviewVisual() {
  return (
    <div className="ov3830" role="img" aria-label={GOAL}>
      <style>{`
.ov3830{display:grid;gap:10px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3830 .in{justify-self:start;font-family:monospace;color:var(--text-dim);border:1px dashed var(--border);border-radius:6px;padding:2px 8px}
.ov3830 .stage{display:flex;justify-content:center;min-height:60px;align-items:center}
.ov3830 .goal{color:var(--primary);font-weight:600;text-align:center}
.ov3830 .chip{display:inline-flex;align-items:center;justify-content:center;min-width:36px;height:30px;padding:0 6px;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-family:monospace;font-size:12px;box-sizing:border-box}
@keyframes ov3830-on{0%,100%{background:var(--surface);border-color:var(--border)}20%,50%{background:color-mix(in srgb,var(--primary) 35%,transparent);border-color:var(--primary)}}
.ov3830 .row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center;position:relative}
.ov3830 .on{animation:ov3830-on 3.85s ease-in-out infinite}
.ov3830 .col{display:flex;flex-direction:column-reverse;gap:6px;align-items:center}
.ov3830 .col .chip{min-width:80px}
.ov3830 .grid{display:grid;gap:6px;justify-content:center}
.ov3830 .tree{display:flex;flex-direction:column;gap:6px;align-items:center}
.ov3830 .lvl{display:flex;gap:10px;justify-content:center}
.ov3830 .arr{color:var(--text-dim)}
.ov3830 .dot{position:absolute;left:0;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:var(--primary);animation:ov3830-dot 3.85s linear infinite}
.ov3830 .row{position:relative}
@keyframes ov3830-dot{from{left:0%}to{left:95%}}
.ov3830 .col2{display:flex;flex-direction:column;gap:8px;align-items:center}
.ov3830 .mid{color:var(--text-dim);font-size:12px}
.ov3830 .piece{display:inline-block;padding:4px 8px;border-radius:6px;background:color-mix(in srgb,var(--primary) 18%,transparent);border:1px solid var(--primary);font-family:monospace;font-size:12px;animation:ov3830-split 3.85s ease-in-out infinite}
@keyframes ov3830-split{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes ov3830-push{0%{opacity:0;transform:translateY(-10px)}12%,70%{opacity:1;transform:none}85%,100%{opacity:.15;transform:none}}
.ov3830 .bar{display:flex;align-items:center;gap:8px;width:100%}
.ov3830 .bl{min-width:44px;font-family:monospace;font-size:12px;color:var(--text-dim)}
.ov3830 .bfill{display:block;height:10px;border-radius:5px;background:var(--primary)}
@keyframes ov3830-grow{0%{transform:scaleX(0)}60%,100%{transform:scaleX(1)}}
.ov3830 .bfill{transform-origin:left}
.ov3830 .zig{display:flex;align-items:flex-end;gap:8px;height:90px}
.ov3830 .zcol{display:flex;flex-direction:column;align-items:center;gap:4px;justify-content:flex-end;height:100%}
.ov3830 .zbar{display:block;width:18px;background:var(--primary);border-radius:4px;animation:ov3830-zig 3.85s ease-in-out infinite;transform-origin:bottom}
@keyframes ov3830-zig{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
@media (prefers-reduced-motion: reduce){.ov3830 *{animation:none!important}}
`}</style>
      <div className="in">{INPUT}</div>
      <div className="stage"><div className="zig">{T.map((t, i) => <div key={i} className="zcol"><span className="zbar" style={{height:(i % 2 === 0 ? 70 : 25 + ((i * 13) % 30)) + 'px', animationDelay:(i * 0.2).toFixed(2)+'s'}} /><span className="bl">{t}</span></div>)}</div></div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
