const css = `
.ov2753{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2753 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2753 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2753 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2753-pulse 2.4s ease-in-out infinite}
.ov2753 .arrow{color:var(--text-dim)}
.ov2753 .lbl{color:var(--text-dim);font-size:12px}
.ov2753 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2753 .bar i{display:block;height:100%;background:var(--primary)}
.ov2753 .move{animation:ov2753-move 2.6s ease-in-out infinite}
.ov2753 .drop{animation:ov2753-drop 2.6s ease-in infinite}
.ov2753 .blink{animation:ov2753-blink 2s steps(2,start) infinite}
@keyframes ov2753-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2753-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2753-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2753-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2753 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2753" role="img" aria-label="Count houses in a circular street with a step limit">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot move">H1</span><span className="c move">H2</span><span className="c move">H3</span></div></div>
      <div className="r"><span className="c hot">step right, close the door</span></div>
      <div className="lbl">walk the ring until the door count is known</div>
    </div>
  )
}
