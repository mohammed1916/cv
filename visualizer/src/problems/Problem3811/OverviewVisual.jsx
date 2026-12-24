// Overview visual for Problem 3811: a looping picture of the task, with invented labels only.
const T = ["3","-1","2","-2"]
const INPUT = "cut points"
const GOAL = "Count alternating XOR partitions"

export default function OverviewVisual() {
  return (
    <div className="ov3811" role="img" aria-label={GOAL}>
      <style>{`
.ov3811{display:grid;gap:10px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3811 .in{justify-self:start;font-family:monospace;color:var(--text-dim);border:1px dashed var(--border);border-radius:6px;padding:2px 8px}
.ov3811 .stage{display:flex;justify-content:center;min-height:60px;align-items:center}
.ov3811 .goal{color:var(--primary);font-weight:600;text-align:center}
.ov3811 .chip{display:inline-flex;align-items:center;justify-content:center;min-width:36px;height:30px;padding:0 6px;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-family:monospace;font-size:12px;box-sizing:border-box}
@keyframes ov3811-on{0%,100%{background:var(--surface);border-color:var(--border)}20%,50%{background:color-mix(in srgb,var(--primary) 35%,transparent);border-color:var(--primary)}}
.ov3811 .row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center;position:relative}
.ov3811 .on{animation:ov3811-on 3.40s ease-in-out infinite}
.ov3811 .col{display:flex;flex-direction:column-reverse;gap:6px;align-items:center}
.ov3811 .col .chip{min-width:80px}
.ov3811 .grid{display:grid;gap:6px;justify-content:center}
.ov3811 .tree{display:flex;flex-direction:column;gap:6px;align-items:center}
.ov3811 .lvl{display:flex;gap:10px;justify-content:center}
.ov3811 .arr{color:var(--text-dim)}
.ov3811 .dot{position:absolute;left:0;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:var(--primary);animation:ov3811-dot 3.40s linear infinite}
.ov3811 .row{position:relative}
@keyframes ov3811-dot{from{left:0%}to{left:95%}}
.ov3811 .col2{display:flex;flex-direction:column;gap:8px;align-items:center}
.ov3811 .mid{color:var(--text-dim);font-size:12px}
.ov3811 .piece{display:inline-block;padding:4px 8px;border-radius:6px;background:color-mix(in srgb,var(--primary) 18%,transparent);border:1px solid var(--primary);font-family:monospace;font-size:12px;animation:ov3811-split 3.40s ease-in-out infinite}
@keyframes ov3811-split{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes ov3811-push{0%{opacity:0;transform:translateY(-10px)}12%,70%{opacity:1;transform:none}85%,100%{opacity:.15;transform:none}}
.ov3811 .bar{display:flex;align-items:center;gap:8px;width:100%}
.ov3811 .bl{min-width:44px;font-family:monospace;font-size:12px;color:var(--text-dim)}
.ov3811 .bfill{display:block;height:10px;border-radius:5px;background:var(--primary)}
@keyframes ov3811-grow{0%{transform:scaleX(0)}60%,100%{transform:scaleX(1)}}
.ov3811 .bfill{transform-origin:left}
.ov3811 .zig{display:flex;align-items:flex-end;gap:8px;height:90px}
.ov3811 .zcol{display:flex;flex-direction:column;align-items:center;gap:4px;justify-content:flex-end;height:100%}
.ov3811 .zbar{display:block;width:18px;background:var(--primary);border-radius:4px;animation:ov3811-zig 3.40s ease-in-out infinite;transform-origin:bottom}
@keyframes ov3811-zig{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
@media (prefers-reduced-motion: reduce){.ov3811 *{animation:none!important}}
`}</style>
      <div className="in">{INPUT}</div>
      <div className="stage"><div className="zig">{T.map((t, i) => <div key={i} className="zcol"><span className="zbar" style={{height:(i % 2 === 0 ? 70 : 25 + ((i * 13) % 30)) + 'px', animationDelay:(i * 0.2).toFixed(2)+'s'}} /><span className="bl">{t}</span></div>)}</div></div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
