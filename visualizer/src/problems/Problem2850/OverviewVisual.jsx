const css = `
.ov2850{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2850 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2850 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2850 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2850-pulse 2.4s ease-in-out infinite}
.ov2850 .arrow{color:var(--text-dim)}
.ov2850 .lbl{color:var(--text-dim);font-size:12px}
.ov2850 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2850 .bar i{display:block;height:100%;background:var(--primary)}
.ov2850 .move{animation:ov2850-move 2.6s ease-in-out infinite}
.ov2850 .drop{animation:ov2850-drop 2.6s ease-in infinite}
.ov2850 .blink{animation:ov2850-blink 2s steps(2,start) infinite}
@keyframes ov2850-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2850-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2850-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2850-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2850 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2850" role="img" aria-label="Move stones to fill a 3 by 3 grid">
      <style>{css}</style>
      <div className="r"><span className="c move">■</span><span className="c ">■</span><span className="c ">□</span></div>
      <div className="r"><span className="c hot">min total Manhattan moves</span></div>
      <div className="lbl">pair each surplus stone with an empty cell</div>
    </div>
  )
}
