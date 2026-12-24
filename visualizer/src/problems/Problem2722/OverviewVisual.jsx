const css = `
.ov2722{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2722 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2722 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2722 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2722-pulse 2.4s ease-in-out infinite}
.ov2722 .arrow{color:var(--text-dim)}
.ov2722 .lbl{color:var(--text-dim);font-size:12px}
.ov2722 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2722 .bar i{display:block;height:100%;background:var(--primary)}
.ov2722 .move{animation:ov2722-move 2.6s ease-in-out infinite}
.ov2722 .drop{animation:ov2722-drop 2.6s ease-in infinite}
.ov2722 .blink{animation:ov2722-blink 2s steps(2,start) infinite}
@keyframes ov2722-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2722-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2722-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2722-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2722 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2722" role="img" aria-label="Join two arrays by id">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">id 1</span><span className="c ">id 2</span></div><span className="arrow">→</span><div className="r"><span className="c hot move">id 1</span><span className="c move">id 3</span></div></div>
      <div className="r"><span className="c hot">merged row</span></div>
      <div className="lbl">objects with the same id merge into one</div>
    </div>
  )
}
