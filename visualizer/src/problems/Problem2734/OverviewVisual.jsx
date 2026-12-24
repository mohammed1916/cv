const css = `
.ov2734{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2734 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2734 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2734 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2734-pulse 2.4s ease-in-out infinite}
.ov2734 .arrow{color:var(--text-dim)}
.ov2734 .lbl{color:var(--text-dim);font-size:12px}
.ov2734 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2734 .bar i{display:block;height:100%;background:var(--primary)}
.ov2734 .move{animation:ov2734-move 2.6s ease-in-out infinite}
.ov2734 .drop{animation:ov2734-drop 2.6s ease-in infinite}
.ov2734 .blink{animation:ov2734-blink 2s steps(2,start) infinite}
@keyframes ov2734-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2734-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2734-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2734-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2734 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2734" role="img" aria-label="Shift one run back by one letter">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">c</span><span className="c hot ">b</span><span className="c ">a</span></div><span className="arrow">→</span><div className="r"><span className="c hot move">b</span><span className="c hot move">a</span><span className="c move">a</span></div></div>
      <div className="lbl">apply the shift once to the earliest non-a run</div>
    </div>
  )
}
