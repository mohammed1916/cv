const css = `
.ov2769{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2769 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2769 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2769 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2769-pulse 2.4s ease-in-out infinite}
.ov2769 .arrow{color:var(--text-dim)}
.ov2769 .lbl{color:var(--text-dim);font-size:12px}
.ov2769 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2769 .bar i{display:block;height:100%;background:var(--primary)}
.ov2769 .move{animation:ov2769-move 2.6s ease-in-out infinite}
.ov2769 .drop{animation:ov2769-drop 2.6s ease-in infinite}
.ov2769 .blink{animation:ov2769-blink 2s steps(2,start) infinite}
@keyframes ov2769-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2769-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2769-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2769-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2769 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2769" role="img" aria-label="Largest achievable number after t steps">
      <style>{css}</style>
      <div className="r"><span className="c ">num</span><span className="c move">+ 2 per step</span><span className="c hot">× t</span></div>
      <div className="lbl">each step raises the reachable value by two</div>
    </div>
  )
}
