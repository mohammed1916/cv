const css = `
.ov2873{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2873 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2873 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2873 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2873-pulse 2.4s ease-in-out infinite}
.ov2873 .arrow{color:var(--text-dim)}
.ov2873 .lbl{color:var(--text-dim);font-size:12px}
.ov2873 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2873 .bar i{display:block;height:100%;background:var(--primary)}
.ov2873 .move{animation:ov2873-move 2.6s ease-in-out infinite}
.ov2873 .drop{animation:ov2873-drop 2.6s ease-in infinite}
.ov2873 .blink{animation:ov2873-blink 2s steps(2,start) infinite}
@keyframes ov2873-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2873-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2873-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2873-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2873 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2873" role="img" aria-label="Largest triple value with differences">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">5</span><span className="c hot ">2</span><span className="c hot ">7</span></div></div>
      <div className="r"><span className="c hot">(max prefix − nums[j]) × nums[k]</span></div>
      <div className="lbl">track the best prefix and best difference in one pass</div>
    </div>
  )
}
