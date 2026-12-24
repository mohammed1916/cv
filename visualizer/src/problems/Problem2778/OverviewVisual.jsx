const css = `
.ov2778{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2778 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2778 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2778 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2778-pulse 2.4s ease-in-out infinite}
.ov2778 .arrow{color:var(--text-dim)}
.ov2778 .lbl{color:var(--text-dim);font-size:12px}
.ov2778 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2778 .bar i{display:block;height:100%;background:var(--primary)}
.ov2778 .move{animation:ov2778-move 2.6s ease-in-out infinite}
.ov2778 .drop{animation:ov2778-drop 2.6s ease-in infinite}
.ov2778 .blink{animation:ov2778-blink 2s steps(2,start) infinite}
@keyframes ov2778-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2778-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2778-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2778-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2778 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2778" role="img" aria-label="Sum of squares at positions dividing the length">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">1</span><span className="c hot ">2</span><span className="c ">3</span><span className="c hot ">4</span></div></div>
      <div className="r"><span className="c hot">len 4: positions 1, 2, 4</span></div>
      <div className="lbl">square only the 1-based positions that divide n</div>
    </div>
  )
}
