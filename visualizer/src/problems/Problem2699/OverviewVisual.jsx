const css = `
.ov2699{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2699 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2699 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2699 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2699-pulse 2.4s ease-in-out infinite}
.ov2699 .arrow{color:var(--text-dim)}
.ov2699 .lbl{color:var(--text-dim);font-size:12px}
.ov2699 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2699 .bar i{display:block;height:100%;background:var(--primary)}
.ov2699 .move{animation:ov2699-move 2.6s ease-in-out infinite}
.ov2699 .drop{animation:ov2699-drop 2.6s ease-in infinite}
.ov2699 .blink{animation:ov2699-blink 2s steps(2,start) infinite}
@keyframes ov2699-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2699-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2699-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2699-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2699 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2699" role="img" aria-label="Set unknown edge weights to hit a target">
      <style>{css}</style>
      <div className="r"><span className="c ">s</span><span className="c hot">w=?</span><span className="c ">t</span></div>
      <div className="r"><span className="c ">s</span><span className="c move">w=1</span><span className="c ">t</span></div>
      <div className="lbl">open unknown edges one at a time until the path length matches</div>
    </div>
  )
}
