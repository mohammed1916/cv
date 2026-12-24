const css = `
.ov2724{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2724 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2724 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2724 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2724-pulse 2.4s ease-in-out infinite}
.ov2724 .arrow{color:var(--text-dim)}
.ov2724 .lbl{color:var(--text-dim);font-size:12px}
.ov2724 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2724 .bar i{display:block;height:100%;background:var(--primary)}
.ov2724 .move{animation:ov2724-move 2.6s ease-in-out infinite}
.ov2724 .drop{animation:ov2724-drop 2.6s ease-in infinite}
.ov2724 .blink{animation:ov2724-blink 2s steps(2,start) infinite}
@keyframes ov2724-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2724-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2724-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2724-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2724 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2724" role="img" aria-label="Sort by a key function">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c ">z</span><span className="c ">a</span><span className="c ">m</span></div><span className="arrow">→</span><div className="r"><span className="c hot move">a</span><span className="c hot move">m</span><span className="c hot move">z</span></div></div>
      <div className="lbl">order the array by the value the function returns</div>
    </div>
  )
}
