const css = `
.ov2688{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2688 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2688 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2688 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2688-pulse 2.4s ease-in-out infinite}
.ov2688 .arrow{color:var(--text-dim)}
.ov2688 .lbl{color:var(--text-dim);font-size:12px}
.ov2688 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2688 .bar i{display:block;height:100%;background:var(--primary)}
.ov2688 .move{animation:ov2688-move 2.6s ease-in-out infinite}
.ov2688 .drop{animation:ov2688-drop 2.6s ease-in infinite}
.ov2688 .blink{animation:ov2688-blink 2s steps(2,start) infinite}
@keyframes ov2688-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2688-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2688-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2688-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2688 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2688" role="img" aria-label="Users active on two consecutive days">
      <style>{css}</style>
      <div className="lbl">Mark each user day, then look for neighbouring days</div>
      <div className="r"><div className="r"><span className="c hot ">d1</span><span className="c hot ">d2</span><span className="c ">d3</span></div><span className="arrow">user A</span></div>
      <div className="r"><div className="r"><span className="c hot ">d1</span><span className="c ">d2</span><span className="c hot ">d3</span></div><span className="arrow">user B</span></div>
      <div className="lbl">a pair of adjacent active days keeps the user</div>
    </div>
  )
}
