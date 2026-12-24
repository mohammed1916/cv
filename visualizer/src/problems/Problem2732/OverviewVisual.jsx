const css = `
.ov2732{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2732 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2732 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2732 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2732-pulse 2.4s ease-in-out infinite}
.ov2732 .arrow{color:var(--text-dim)}
.ov2732 .lbl{color:var(--text-dim);font-size:12px}
.ov2732 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2732 .bar i{display:block;height:100%;background:var(--primary)}
.ov2732 .move{animation:ov2732-move 2.6s ease-in-out infinite}
.ov2732 .drop{animation:ov2732-drop 2.6s ease-in infinite}
.ov2732 .blink{animation:ov2732-blink 2s steps(2,start) infinite}
@keyframes ov2732-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2732-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2732-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2732-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2732 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2732" role="img" aria-label="Find a good subset of a binary matrix">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">1</span><span className="c ">0</span><span className="c hot ">1</span></div></div>
      <div className="r"><div className="r"><span className="c ">0</span><span className="c hot ">1</span><span className="c ">0</span></div></div>
      <div className="r"><span className="c hot">row subset AND to 0</span></div>
      <div className="lbl">pick rows whose bitwise AND is zero</div>
    </div>
  )
}
