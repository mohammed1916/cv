const css = `
.ov2698{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2698 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2698 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2698 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2698-pulse 2.4s ease-in-out infinite}
.ov2698 .arrow{color:var(--text-dim)}
.ov2698 .lbl{color:var(--text-dim);font-size:12px}
.ov2698 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2698 .bar i{display:block;height:100%;background:var(--primary)}
.ov2698 .move{animation:ov2698-move 2.6s ease-in-out infinite}
.ov2698 .drop{animation:ov2698-drop 2.6s ease-in infinite}
.ov2698 .blink{animation:ov2698-blink 2s steps(2,start) infinite}
@keyframes ov2698-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2698-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2698-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2698-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2698 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2698" role="img" aria-label="Split digits of a square into sums">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c ">1</span><span className="c ">8</span><span className="c ">2</span><span className="c ">4</span></div><span className="arrow">→</span><div className="r"><span className="c hot ">18</span><span className="c ">2</span><span className="c ">4</span></div><span className="arrow">→</span><div className="lbl">sum 18 + 2 + 4 = 24</div></div>
      <div className="lbl">does the split add up to the number itself?</div>
    </div>
  )
}
