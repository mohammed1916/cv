const css = `
.ov2716{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2716 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2716 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2716 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2716-pulse 2.4s ease-in-out infinite}
.ov2716 .arrow{color:var(--text-dim)}
.ov2716 .lbl{color:var(--text-dim);font-size:12px}
.ov2716 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2716 .bar i{display:block;height:100%;background:var(--primary)}
.ov2716 .move{animation:ov2716-move 2.6s ease-in-out infinite}
.ov2716 .drop{animation:ov2716-drop 2.6s ease-in infinite}
.ov2716 .blink{animation:ov2716-blink 2s steps(2,start) infinite}
@keyframes ov2716-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2716-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2716-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2716-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2716 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2716" role="img" aria-label="Minimize string length by removing repeats">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">a</span><span className="c ">b</span><span className="c hot ">a</span><span className="c ">c</span><span className="c hot ">b</span></div></div>
      <div className="r"><div className="r"><span className="c move">a</span><span className="c move">b</span><span className="c move">c</span></div></div>
      <div className="lbl">each letter type survives once</div>
    </div>
  )
}
