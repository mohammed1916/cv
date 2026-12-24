// Overview visual for Problem 3812: a looping picture of the task, with invented labels only.
const T = ["a-b","b-c"]
const INPUT = "node toggles"
const GOAL = "Fewest edge toggles on a tree"

export default function OverviewVisual() {
  return (
    <div className="ov3812" role="img" aria-label={GOAL}>
      <style>{`
.ov3812{display:grid;gap:10px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3812 .in{justify-self:start;font-family:monospace;color:var(--text-dim);border:1px dashed var(--border);border-radius:6px;padding:2px 8px}
.ov3812 .stage{display:flex;justify-content:center;min-height:60px;align-items:center}
.ov3812 .goal{color:var(--primary);font-weight:600;text-align:center}
.ov3812 .chip{display:inline-flex;align-items:center;justify-content:center;min-width:36px;height:30px;padding:0 6px;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-family:monospace;font-size:12px;box-sizing:border-box}
@keyframes ov3812-on{0%,100%{background:var(--surface);border-color:var(--border)}20%,50%{background:color-mix(in srgb,var(--primary) 35%,transparent);border-color:var(--primary)}}
.ov3812 .row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center;position:relative}
.ov3812 .on{animation:ov3812-on 3.00s ease-in-out infinite}
.ov3812 .col{display:flex;flex-direction:column-reverse;gap:6px;align-items:center}
.ov3812 .col .chip{min-width:80px}
.ov3812 .grid{display:grid;gap:6px;justify-content:center}
.ov3812 .tree{display:flex;flex-direction:column;gap:6px;align-items:center}
.ov3812 .lvl{display:flex;gap:10px;justify-content:center}
.ov3812 .arr{color:var(--text-dim)}
.ov3812 .dot{position:absolute;left:0;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:var(--primary);animation:ov3812-dot 3.00s linear infinite}
.ov3812 .row{position:relative}
@keyframes ov3812-dot{from{left:0%}to{left:95%}}
.ov3812 .col2{display:flex;flex-direction:column;gap:8px;align-items:center}
.ov3812 .mid{color:var(--text-dim);font-size:12px}
.ov3812 .piece{display:inline-block;padding:4px 8px;border-radius:6px;background:color-mix(in srgb,var(--primary) 18%,transparent);border:1px solid var(--primary);font-family:monospace;font-size:12px;animation:ov3812-split 3.00s ease-in-out infinite}
@keyframes ov3812-split{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes ov3812-push{0%{opacity:0;transform:translateY(-10px)}12%,70%{opacity:1;transform:none}85%,100%{opacity:.15;transform:none}}
.ov3812 .bar{display:flex;align-items:center;gap:8px;width:100%}
.ov3812 .bl{min-width:44px;font-family:monospace;font-size:12px;color:var(--text-dim)}
.ov3812 .bfill{display:block;height:10px;border-radius:5px;background:var(--primary)}
@keyframes ov3812-grow{0%{transform:scaleX(0)}60%,100%{transform:scaleX(1)}}
.ov3812 .bfill{transform-origin:left}
.ov3812 .zig{display:flex;align-items:flex-end;gap:8px;height:90px}
.ov3812 .zcol{display:flex;flex-direction:column;align-items:center;gap:4px;justify-content:flex-end;height:100%}
.ov3812 .zbar{display:block;width:18px;background:var(--primary);border-radius:4px;animation:ov3812-zig 3.00s ease-in-out infinite;transform-origin:bottom}
@keyframes ov3812-zig{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
@media (prefers-reduced-motion: reduce){.ov3812 *{animation:none!important}}
`}</style>
      <div className="in">{INPUT}</div>
      <div className="stage"><div className="tree">{T.slice(0, 1).map((t, i) => <span key={i} className="chip on">{t}</span>)}<div className="lvl">{T.slice(1, 3).map((t, i) => <span key={i} className="chip on" style={{animationDelay:((i + 1) * 0.5).toFixed(2)+'s'}}>{t}</span>)}</div><div className="lvl">{T.slice(3).map((t, i) => <span key={i} className="chip on" style={{animationDelay:((i + 3) * 0.5).toFixed(2)+'s'}}>{t}</span>)}</div></div></div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
