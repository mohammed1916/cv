const css = `
.ov2696{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2696 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2696 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2696 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2696-pulse 2.4s ease-in-out infinite}
.ov2696 .arrow{color:var(--text-dim)}
.ov2696 .lbl{color:var(--text-dim);font-size:12px}
.ov2696 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2696 .bar i{display:block;height:100%;background:var(--primary)}
.ov2696 .move{animation:ov2696-move 2.6s ease-in-out infinite}
.ov2696 .drop{animation:ov2696-drop 2.6s ease-in infinite}
.ov2696 .blink{animation:ov2696-blink 2s steps(2,start) infinite}
@keyframes ov2696-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2696-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2696-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2696-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2696 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2696" role="img" aria-label="Remove AB and CD using a stack">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">A</span><span className="c ">B</span><span className="c ">C</span><span className="c ">D</span><span className="c ">A</span></div></div>
      <div className="r"><div className="r"><span className="c ">A</span><span className="c hot ">B</span><span className="c hot ">C</span><span className="c ">D</span><span className="c ">A</span></div></div>
      <div className="r"><div className="r"><span className="c hot ">A</span></div><span className="arrow">→</span><div className="lbl">AB or CD pair vanishes, keep scanning</div></div>
      <div className="lbl">push letters, pop when the top two form a removable pair</div>
    </div>
  )
}
