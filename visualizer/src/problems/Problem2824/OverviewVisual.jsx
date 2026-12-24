const css = `
.ov2824{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2824 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2824 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2824 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2824-pulse 2.4s ease-in-out infinite}
.ov2824 .arrow{color:var(--text-dim)}
.ov2824 .lbl{color:var(--text-dim);font-size:12px}
.ov2824 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2824 .bar i{display:block;height:100%;background:var(--primary)}
.ov2824 .move{animation:ov2824-move 2.6s ease-in-out infinite}
.ov2824 .drop{animation:ov2824-drop 2.6s ease-in infinite}
.ov2824 .blink{animation:ov2824-blink 2s steps(2,start) infinite}
@keyframes ov2824-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2824-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2824-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2824-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2824 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2824" role="img" aria-label="Count pairs with sum below target">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot move">1</span><span className="c move">2</span><span className="c move">5</span><span className="c hot move">7</span></div></div>
      <div className="r"><span className="c hot">two pointers meet in the middle</span></div>
      <div className="lbl">count every pair whose sum stays under the target</div>
    </div>
  )
}
