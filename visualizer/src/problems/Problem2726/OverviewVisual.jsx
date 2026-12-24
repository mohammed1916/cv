const css = `
.ov2726{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2726 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2726 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2726 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2726-pulse 2.4s ease-in-out infinite}
.ov2726 .arrow{color:var(--text-dim)}
.ov2726 .lbl{color:var(--text-dim);font-size:12px}
.ov2726 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2726 .bar i{display:block;height:100%;background:var(--primary)}
.ov2726 .move{animation:ov2726-move 2.6s ease-in-out infinite}
.ov2726 .drop{animation:ov2726-drop 2.6s ease-in infinite}
.ov2726 .blink{animation:ov2726-blink 2s steps(2,start) infinite}
@keyframes ov2726-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2726-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2726-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2726-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2726 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2726" role="img" aria-label="Calculator with chained methods">
      <style>{css}</style>
      <div className="r"><span className="c hot">new Calc(2)</span><span className="arrow">→</span><span className="c move">.add(3)</span><span className="arrow">→</span><span className="c ">.mul(2)</span></div>
      <div className="r"><span className="c hot">result 10</span></div>
      <div className="lbl">every method returns the calculator for chaining</div>
    </div>
  )
}
