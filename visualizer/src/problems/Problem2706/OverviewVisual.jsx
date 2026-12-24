const css = `
.ov2706{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2706 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2706 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2706 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2706-pulse 2.4s ease-in-out infinite}
.ov2706 .arrow{color:var(--text-dim)}
.ov2706 .lbl{color:var(--text-dim);font-size:12px}
.ov2706 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2706 .bar i{display:block;height:100%;background:var(--primary)}
.ov2706 .move{animation:ov2706-move 2.6s ease-in-out infinite}
.ov2706 .drop{animation:ov2706-drop 2.6s ease-in infinite}
.ov2706 .blink{animation:ov2706-blink 2s steps(2,start) infinite}
@keyframes ov2706-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2706-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2706-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2706-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2706 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2706" role="img" aria-label="Buy exactly two chocolates">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c ">3</span><span className="c hot ">1</span><span className="c ">4</span></div><span className="arrow">→</span><span className="c move">1 + 3 = 4</span></div>
      <div className="r"><span className="c ">money 7</span><span className="arrow">→</span><span className="c hot">left 3</span></div>
      <div className="lbl">the two cheapest prices; keep the change when affordable</div>
    </div>
  )
}
