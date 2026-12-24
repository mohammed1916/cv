const css = `
.ov2694{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2694 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2694 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2694 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2694-pulse 2.4s ease-in-out infinite}
.ov2694 .arrow{color:var(--text-dim)}
.ov2694 .lbl{color:var(--text-dim);font-size:12px}
.ov2694 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2694 .bar i{display:block;height:100%;background:var(--primary)}
.ov2694 .move{animation:ov2694-move 2.6s ease-in-out infinite}
.ov2694 .drop{animation:ov2694-drop 2.6s ease-in infinite}
.ov2694 .blink{animation:ov2694-blink 2s steps(2,start) infinite}
@keyframes ov2694-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2694-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2694-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2694-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2694 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2694" role="img" aria-label="Subscribe, emit, unsubscribe">
      <style>{css}</style>
      <div className="r"><span className="c hot">subscribe</span><span className="c move">emit</span><span className="c ">unsubscribe</span></div>
      <div className="r"><span className="c ">listener 1</span><span className="c move">listener 2</span><span className="c ">listener 3</span></div>
      <div className="lbl">emit calls listeners in order for that event name</div>
    </div>
  )
}
