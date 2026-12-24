const css = `
.ov2779{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2779 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2779 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2779 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2779-pulse 2.4s ease-in-out infinite}
.ov2779 .arrow{color:var(--text-dim)}
.ov2779 .lbl{color:var(--text-dim);font-size:12px}
.ov2779 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2779 .bar i{display:block;height:100%;background:var(--primary)}
.ov2779 .move{animation:ov2779-move 2.6s ease-in-out infinite}
.ov2779 .drop{animation:ov2779-drop 2.6s ease-in infinite}
.ov2779 .blink{animation:ov2779-blink 2s steps(2,start) infinite}
@keyframes ov2779-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2779-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2779-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2779-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2779 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2779" role="img" aria-label="Largest window after shifting by k">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">1</span><span className="c hot ">4</span><span className="c hot ">9</span></div></div>
      <div className="r"><span className="c move">spread ≤ 2k window</span></div>
      <div className="lbl">sort, then slide a window of spread two k</div>
    </div>
  )
}
