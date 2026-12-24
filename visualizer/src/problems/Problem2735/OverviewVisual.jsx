const css = `
.ov2735{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2735 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2735 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2735 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2735-pulse 2.4s ease-in-out infinite}
.ov2735 .arrow{color:var(--text-dim)}
.ov2735 .lbl{color:var(--text-dim);font-size:12px}
.ov2735 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2735 .bar i{display:block;height:100%;background:var(--primary)}
.ov2735 .move{animation:ov2735-move 2.6s ease-in-out infinite}
.ov2735 .drop{animation:ov2735-drop 2.6s ease-in infinite}
.ov2735 .blink{animation:ov2735-blink 2s steps(2,start) infinite}
@keyframes ov2735-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2735-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2735-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2735-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2735 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2735" role="img" aria-label="Collect chocolates with rotations">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c ">20</span><span className="c hot ">1</span><span className="c ">15</span></div></div>
      <div className="r"><div className="r"><span className="c hot move">1</span><span className="c move">15</span><span className="c move">20</span></div></div>
      <div className="lbl">each rotation has a cost, buy the cheapest types</div>
    </div>
  )
}
