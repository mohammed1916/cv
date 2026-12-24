const css = `
.ov2733{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2733 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2733 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2733 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2733-pulse 2.4s ease-in-out infinite}
.ov2733 .arrow{color:var(--text-dim)}
.ov2733 .lbl{color:var(--text-dim);font-size:12px}
.ov2733 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2733 .bar i{display:block;height:100%;background:var(--primary)}
.ov2733 .move{animation:ov2733-move 2.6s ease-in-out infinite}
.ov2733 .drop{animation:ov2733-drop 2.6s ease-in infinite}
.ov2733 .blink{animation:ov2733-blink 2s steps(2,start) infinite}
@keyframes ov2733-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2733-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2733-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2733-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2733 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2733" role="img" aria-label="Element that is neither minimum nor maximum">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c move">7</span><span className="c move">2</span><span className="c move">9</span><span className="c hot move">4</span></div></div>
      <div className="r"><span className="c hot">min 2 and max 9 are skipped</span></div>
      <div className="lbl">return any value strictly between the extremes, else -1</div>
    </div>
  )
}
