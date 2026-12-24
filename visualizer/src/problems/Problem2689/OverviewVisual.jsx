const css = `
.ov2689{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2689 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2689 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2689 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2689-pulse 2.4s ease-in-out infinite}
.ov2689 .arrow{color:var(--text-dim)}
.ov2689 .lbl{color:var(--text-dim);font-size:12px}
.ov2689 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2689 .bar i{display:block;height:100%;background:var(--primary)}
.ov2689 .move{animation:ov2689-move 2.6s ease-in-out infinite}
.ov2689 .drop{animation:ov2689-drop 2.6s ease-in infinite}
.ov2689 .blink{animation:ov2689-blink 2s steps(2,start) infinite}
@keyframes ov2689-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2689-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2689-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2689-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2689 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2689" role="img" aria-label="Walk a rope tree to find the k-th character">
      <style>{css}</style>
      <div className="r"><span className="c hot">left 4</span><span className="c ">right 3</span></div>
      <div className="r"><span className="c ">ab</span><span className="c move">cde</span><span className="c ">fg</span></div>
      <div className="lbl">k = 5 falls in the right branch, so skip the left length</div>
    </div>
  )
}
