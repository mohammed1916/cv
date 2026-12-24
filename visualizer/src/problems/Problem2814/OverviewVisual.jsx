const css = `
.ov2814{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2814 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2814 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2814 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2814-pulse 2.4s ease-in-out infinite}
.ov2814 .arrow{color:var(--text-dim)}
.ov2814 .lbl{color:var(--text-dim);font-size:12px}
.ov2814 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2814 .bar i{display:block;height:100%;background:var(--primary)}
.ov2814 .move{animation:ov2814-move 2.6s ease-in-out infinite}
.ov2814 .drop{animation:ov2814-drop 2.6s ease-in infinite}
.ov2814 .blink{animation:ov2814-blink 2s steps(2,start) infinite}
@keyframes ov2814-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2814-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2814-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2814-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2814 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2814" role="img" aria-label="Reach the destination before the flood">
      <style>{css}</style>
      <div className="r"><span className="c ">water t=1</span><span className="c move">water t=2</span></div>
      <div className="r"><span className="c hot">step only when ahead of water</span></div>
      <div className="lbl">BFS flood times, then a race against the water</div>
    </div>
  )
}
