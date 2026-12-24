const css = `
.ov2701{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2701 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2701 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2701 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2701-pulse 2.4s ease-in-out infinite}
.ov2701 .arrow{color:var(--text-dim)}
.ov2701 .lbl{color:var(--text-dim);font-size:12px}
.ov2701 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2701 .bar i{display:block;height:100%;background:var(--primary)}
.ov2701 .move{animation:ov2701-move 2.6s ease-in-out infinite}
.ov2701 .drop{animation:ov2701-drop 2.6s ease-in infinite}
.ov2701 .blink{animation:ov2701-blink 2s steps(2,start) infinite}
@keyframes ov2701-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2701-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2701-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2701-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2701 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2701" role="img" aria-label="Runs of three rising days">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">d1 100</span><span className="c hot ">d2 120</span><span className="c hot ">d3 150</span></div></div>
      <div className="r"><div className="r"><span className="c ">d1 90</span><span className="c ">d2 80</span><span className="c ">d3 95</span></div></div>
      <div className="lbl">keep customers with three days of strictly rising amounts</div>
    </div>
  )
}
