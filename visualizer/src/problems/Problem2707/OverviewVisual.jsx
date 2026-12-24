const css = `
.ov2707{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2707 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2707 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2707 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2707-pulse 2.4s ease-in-out infinite}
.ov2707 .arrow{color:var(--text-dim)}
.ov2707 .lbl{color:var(--text-dim);font-size:12px}
.ov2707 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2707 .bar i{display:block;height:100%;background:var(--primary)}
.ov2707 .move{animation:ov2707-move 2.6s ease-in-out infinite}
.ov2707 .drop{animation:ov2707-drop 2.6s ease-in infinite}
.ov2707 .blink{animation:ov2707-blink 2s steps(2,start) infinite}
@keyframes ov2707-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2707-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2707-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2707-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2707 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2707" role="img" aria-label="Fewest extra characters with dictionary words">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">l</span><span className="c hot ">e</span><span className="c hot ">e</span><span className="c hot ">t</span><span className="c ">c</span><span className="c ">o</span><span className="c ">d</span><span className="c ">e</span></div></div>
      <div className="r"><div className="r"><span className="c hot move">lee</span><span className="c move">t</span><span className="c hot move">code</span></div></div>
      <div className="lbl">pick words to cover the string, count the leftovers</div>
    </div>
  )
}
