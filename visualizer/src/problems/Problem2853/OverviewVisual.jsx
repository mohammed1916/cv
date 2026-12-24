const css = `
.ov2853{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2853 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2853 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2853 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2853-pulse 2.4s ease-in-out infinite}
.ov2853 .arrow{color:var(--text-dim)}
.ov2853 .lbl{color:var(--text-dim);font-size:12px}
.ov2853 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2853 .bar i{display:block;height:100%;background:var(--primary)}
.ov2853 .move{animation:ov2853-move 2.6s ease-in-out infinite}
.ov2853 .drop{animation:ov2853-drop 2.6s ease-in infinite}
.ov2853 .blink{animation:ov2853-blink 2s steps(2,start) infinite}
@keyframes ov2853-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2853-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2853-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2853-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2853 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2853" role="img" aria-label="Salary gap between two departments">
      <style>{css}</style>
      <div className="r"><span className="c hot">dept A: top 90</span><span className="c ">dept B: top 70</span></div>
      <div className="r"><span className="c move">difference 20</span></div>
      <div className="lbl">find each top salary, then subtract</div>
    </div>
  )
}
