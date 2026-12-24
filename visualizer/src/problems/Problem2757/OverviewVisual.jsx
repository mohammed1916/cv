const css = `
.ov2757{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2757 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2757 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2757 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2757-pulse 2.4s ease-in-out infinite}
.ov2757 .arrow{color:var(--text-dim)}
.ov2757 .lbl{color:var(--text-dim);font-size:12px}
.ov2757 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2757 .bar i{display:block;height:100%;background:var(--primary)}
.ov2757 .move{animation:ov2757-move 2.6s ease-in-out infinite}
.ov2757 .drop{animation:ov2757-drop 2.6s ease-in infinite}
.ov2757 .blink{animation:ov2757-blink 2s steps(2,start) infinite}
@keyframes ov2757-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2757-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2757-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2757-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2757 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2757" role="img" aria-label="Circular generator with a signed step">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">a</span><span className="c ">b</span><span className="c ">c</span><span className="c ">d</span></div></div>
      <div className="r"><div className="r"><span className="c move">a</span><span className="c move">b</span><span className="c hot move">c</span><span className="c move">d</span></div></div>
      <div className="lbl">each call jumps around the ring and yields</div>
    </div>
  )
}
