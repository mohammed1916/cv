const css = `
.ov2796{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2796 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2796 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2796 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2796-pulse 2.4s ease-in-out infinite}
.ov2796 .arrow{color:var(--text-dim)}
.ov2796 .lbl{color:var(--text-dim);font-size:12px}
.ov2796 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2796 .bar i{display:block;height:100%;background:var(--primary)}
.ov2796 .move{animation:ov2796-move 2.6s ease-in-out infinite}
.ov2796 .drop{animation:ov2796-drop 2.6s ease-in infinite}
.ov2796 .blink{animation:ov2796-blink 2s steps(2,start) infinite}
@keyframes ov2796-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2796-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2796-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2796-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2796 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2796" role="img" aria-label="Repeat a string">
      <style>{css}</style>
      <div className="r"><span className="c move">ab</span><span className="c move">ab</span><span className="c move">ab</span></div>
      <div className="r"><span className="c hot">"ababab"</span></div>
      <div className="lbl">append a copy the given number of times</div>
    </div>
  )
}
