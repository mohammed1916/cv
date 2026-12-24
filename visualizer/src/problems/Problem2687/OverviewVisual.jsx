const css = `
.ov2687{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2687 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2687 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2687 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2687-pulse 2.4s ease-in-out infinite}
.ov2687 .arrow{color:var(--text-dim)}
.ov2687 .lbl{color:var(--text-dim);font-size:12px}
.ov2687 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2687 .bar i{display:block;height:100%;background:var(--primary)}
.ov2687 .move{animation:ov2687-move 2.6s ease-in-out infinite}
.ov2687 .drop{animation:ov2687-drop 2.6s ease-in infinite}
.ov2687 .blink{animation:ov2687-blink 2s steps(2,start) infinite}
@keyframes ov2687-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2687-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2687-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2687-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2687 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2687" role="img" aria-label="Latest end time per bike, newest first">
      <style>{css}</style>
      <div className="lbl">Each bike keeps only its latest ride end</div>
      <div className="r"><div className="r"><span className="c move">bike 7</span><span className="c hot move">09:40</span></div></div>
      <div className="r"><div className="r"><span className="c ">bike 2</span><span className="c ">08:15</span></div></div>
      <div className="r"><div className="r"><span className="c move">bike 9</span><span className="c hot move">11:05</span></div></div>
      <div className="lbl">sort by time, newest at top</div>
    </div>
  )
}
