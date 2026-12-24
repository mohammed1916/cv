const css = `
.ov2794{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2794 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2794 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2794 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2794-pulse 2.4s ease-in-out infinite}
.ov2794 .arrow{color:var(--text-dim)}
.ov2794 .lbl{color:var(--text-dim);font-size:12px}
.ov2794 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2794 .bar i{display:block;height:100%;background:var(--primary)}
.ov2794 .move{animation:ov2794-move 2.6s ease-in-out infinite}
.ov2794 .drop{animation:ov2794-drop 2.6s ease-in infinite}
.ov2794 .blink{animation:ov2794-blink 2s steps(2,start) infinite}
@keyframes ov2794-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2794-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2794-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2794-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2794 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2794" role="img" aria-label="Build an object from two arrays">
      <style>{css}</style>
      <div className="r"><span className="c ">keys: a, b</span><span className="c move">values: 1, 2</span></div>
      <div className="r"><span className="c hot">{'{'}a: 1, b: 2{'}'}</span></div>
      <div className="lbl">pair key and value at the same position</div>
    </div>
  )
}
