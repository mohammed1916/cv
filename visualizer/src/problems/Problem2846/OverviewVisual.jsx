const css = `
.ov2846{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2846 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2846 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2846 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2846-pulse 2.4s ease-in-out infinite}
.ov2846 .arrow{color:var(--text-dim)}
.ov2846 .lbl{color:var(--text-dim);font-size:12px}
.ov2846 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2846 .bar i{display:block;height:100%;background:var(--primary)}
.ov2846 .move{animation:ov2846-move 2.6s ease-in-out infinite}
.ov2846 .drop{animation:ov2846-drop 2.6s ease-in infinite}
.ov2846 .blink{animation:ov2846-blink 2s steps(2,start) infinite}
@keyframes ov2846-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2846-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2846-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2846-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2846 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2846" role="img" aria-label="Equilibrium queries on a tree path">
      <style>{css}</style>
      <div className="r"><span className="c ">edge 1</span><span className="c hot">edge 1</span><span className="c ">edge 2</span></div>
      <div className="r"><span className="c move">change the other edges once</span></div>
      <div className="lbl">keep the most common weight along the path</div>
    </div>
  )
}
