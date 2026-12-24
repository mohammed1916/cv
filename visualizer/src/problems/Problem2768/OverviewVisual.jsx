const css = `
.ov2768{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2768 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2768 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2768 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2768-pulse 2.4s ease-in-out infinite}
.ov2768 .arrow{color:var(--text-dim)}
.ov2768 .lbl{color:var(--text-dim);font-size:12px}
.ov2768 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2768 .bar i{display:block;height:100%;background:var(--primary)}
.ov2768 .move{animation:ov2768-move 2.6s ease-in-out infinite}
.ov2768 .drop{animation:ov2768-drop 2.6s ease-in infinite}
.ov2768 .blink{animation:ov2768-blink 2s steps(2,start) infinite}
@keyframes ov2768-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2768-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2768-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2768-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2768 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2768" role="img" aria-label="Count black cells in each 2 by 2 block">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">■</span><span className="c ">□</span><span className="c hot ">■</span></div></div>
      <div className="r"><div className="r"><span className="c hot move">■</span><span className="c move">■</span><span className="c move">□</span></div></div>
      <div className="lbl">tally each 2x2 window by its black-cell count</div>
    </div>
  )
}
