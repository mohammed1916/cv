const css = `
.ov2773{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2773 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2773 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2773 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2773-pulse 2.4s ease-in-out infinite}
.ov2773 .arrow{color:var(--text-dim)}
.ov2773 .lbl{color:var(--text-dim);font-size:12px}
.ov2773 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2773 .bar i{display:block;height:100%;background:var(--primary)}
.ov2773 .move{animation:ov2773-move 2.6s ease-in-out infinite}
.ov2773 .drop{animation:ov2773-drop 2.6s ease-in infinite}
.ov2773 .blink{animation:ov2773-blink 2s steps(2,start) infinite}
@keyframes ov2773-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2773-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2773-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2773-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2773 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2773" role="img" aria-label="Height of a special binary tree">
      <style>{css}</style>
      <div className="r"><span className="c ">root</span><span className="c move">left</span><span className="c ">right</span></div>
      <div className="r"><span className="c hot">leaves linked, ignore links</span></div>
      <div className="lbl">follow child pointers, count nodes on the deepest path</div>
    </div>
  )
}
