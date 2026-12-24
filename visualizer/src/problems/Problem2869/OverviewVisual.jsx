const css = `
.ov2869{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2869 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2869 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2869 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2869-pulse 2.4s ease-in-out infinite}
.ov2869 .arrow{color:var(--text-dim)}
.ov2869 .lbl{color:var(--text-dim);font-size:12px}
.ov2869 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2869 .bar i{display:block;height:100%;background:var(--primary)}
.ov2869 .move{animation:ov2869-move 2.6s ease-in-out infinite}
.ov2869 .drop{animation:ov2869-drop 2.6s ease-in infinite}
.ov2869 .blink{animation:ov2869-blink 2s steps(2,start) infinite}
@keyframes ov2869-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2869-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2869-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2869-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2869 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2869" role="img" aria-label="Collect values 1 to k from the end">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c ">3</span><span className="c ">1</span><span className="c ">5</span><span className="c hot ">2</span></div><span className="arrow">→</span><span className="c move">pop 2</span></div>
      <div className="r"><span className="c hot">values still missing: 1</span></div>
      <div className="lbl">pop from the end until every value 1 to k is seen</div>
    </div>
  )
}
