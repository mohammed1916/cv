const css = `
.ov2786{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2786 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2786 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2786 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2786-pulse 2.4s ease-in-out infinite}
.ov2786 .arrow{color:var(--text-dim)}
.ov2786 .lbl{color:var(--text-dim);font-size:12px}
.ov2786 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2786 .bar i{display:block;height:100%;background:var(--primary)}
.ov2786 .move{animation:ov2786-move 2.6s ease-in-out infinite}
.ov2786 .drop{animation:ov2786-drop 2.6s ease-in infinite}
.ov2786 .blink{animation:ov2786-blink 2s steps(2,start) infinite}
@keyframes ov2786-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2786-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2786-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2786-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2786 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2786" role="img" aria-label="Visit positions and maximize score">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">2</span><span className="c ">3</span><span className="c hot ">6</span><span className="c ">1</span></div></div>
      <div className="r"><span className="c hot">parity change costs a penalty</span></div>
      <div className="lbl">best score at each index from earlier indexes</div>
    </div>
  )
}
