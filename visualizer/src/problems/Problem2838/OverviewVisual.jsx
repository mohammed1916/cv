const css = `
.ov2838{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2838 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2838 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2838 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2838-pulse 2.4s ease-in-out infinite}
.ov2838 .arrow{color:var(--text-dim)}
.ov2838 .lbl{color:var(--text-dim);font-size:12px}
.ov2838 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2838 .bar i{display:block;height:100%;background:var(--primary)}
.ov2838 .move{animation:ov2838-move 2.6s ease-in-out infinite}
.ov2838 .drop{animation:ov2838-drop 2.6s ease-in infinite}
.ov2838 .blink{animation:ov2838-blink 2s steps(2,start) infinite}
@keyframes ov2838-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2838-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2838-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2838-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2838 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2838" role="img" aria-label="Maximum coins heroes can collect">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">p1 c2</span><span className="c hot ">p3 c5</span><span className="c ">p6 c1</span></div></div>
      <div className="r"><span className="c hot">hero power 4 → 7 coins</span></div>
      <div className="lbl">sort monsters, prefix sums, binary search the limit</div>
    </div>
  )
}
