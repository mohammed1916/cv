const css = `
.ov2875{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2875 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2875 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2875 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2875-pulse 2.4s ease-in-out infinite}
.ov2875 .arrow{color:var(--text-dim)}
.ov2875 .lbl{color:var(--text-dim);font-size:12px}
.ov2875 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2875 .bar i{display:block;height:100%;background:var(--primary)}
.ov2875 .move{animation:ov2875-move 2.6s ease-in-out infinite}
.ov2875 .drop{animation:ov2875-drop 2.6s ease-in infinite}
.ov2875 .blink{animation:ov2875-blink 2s steps(2,start) infinite}
@keyframes ov2875-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2875-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2875-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2875-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2875 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2875" role="img" aria-label="Shortest subarray in an infinite array">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">1</span><span className="c hot ">2</span><span className="c hot ">3</span></div><span className="c ">...</span></div>
      <div className="r"><span className="c move">strip whole copies, find window</span></div>
      <div className="lbl">the target repeats through copies of the array</div>
    </div>
  )
}
