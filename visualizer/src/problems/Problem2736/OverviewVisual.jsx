const css = `
.ov2736{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2736 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2736 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2736 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2736-pulse 2.4s ease-in-out infinite}
.ov2736 .arrow{color:var(--text-dim)}
.ov2736 .lbl{color:var(--text-dim);font-size:12px}
.ov2736 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2736 .bar i{display:block;height:100%;background:var(--primary)}
.ov2736 .move{animation:ov2736-move 2.6s ease-in-out infinite}
.ov2736 .drop{animation:ov2736-drop 2.6s ease-in infinite}
.ov2736 .blink{animation:ov2736-blink 2s steps(2,start) infinite}
@keyframes ov2736-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2736-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2736-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2736-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2736 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2736" role="img" aria-label="Maximum sum queries over two arrays">
      <style>{css}</style>
      <div className="r"><span className="c hot">(a, b)</span><span className="c move">a ≥ x</span><span className="c ">b ≥ y</span></div>
      <div className="r"><span className="c hot">max a + b</span></div>
      <div className="lbl">answer each query with the largest eligible sum</div>
    </div>
  )
}
