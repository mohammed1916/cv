const css = `
.ov2867{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2867 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2867 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2867 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2867-pulse 2.4s ease-in-out infinite}
.ov2867 .arrow{color:var(--text-dim)}
.ov2867 .lbl{color:var(--text-dim);font-size:12px}
.ov2867 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2867 .bar i{display:block;height:100%;background:var(--primary)}
.ov2867 .move{animation:ov2867-move 2.6s ease-in-out infinite}
.ov2867 .drop{animation:ov2867-drop 2.6s ease-in infinite}
.ov2867 .blink{animation:ov2867-blink 2s steps(2,start) infinite}
@keyframes ov2867-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2867-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2867-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2867-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2867 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2867" role="img" aria-label="Valid paths with exactly one prime">
      <style>{css}</style>
      <div className="r"><span className="c hot">2</span><span className="c ">-</span><span className="c ">4</span><span className="c ">-</span><span className="c hot">3</span></div>
      <div className="r"><span className="c move">exactly one prime on path</span></div>
      <div className="lbl">walk outward from nodes, count primes on the path</div>
    </div>
  )
}
