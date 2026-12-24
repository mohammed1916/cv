const css = `
.ov2785{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2785 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2785 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2785 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2785-pulse 2.4s ease-in-out infinite}
.ov2785 .arrow{color:var(--text-dim)}
.ov2785 .lbl{color:var(--text-dim);font-size:12px}
.ov2785 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2785 .bar i{display:block;height:100%;background:var(--primary)}
.ov2785 .move{animation:ov2785-move 2.6s ease-in-out infinite}
.ov2785 .drop{animation:ov2785-drop 2.6s ease-in infinite}
.ov2785 .blink{animation:ov2785-blink 2s steps(2,start) infinite}
@keyframes ov2785-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2785-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2785-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2785-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2785 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2785" role="img" aria-label="Sort the vowels in a string">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c ">h</span><span className="c hot ">E</span><span className="c ">l</span><span className="c ">L</span><span className="c hot ">o</span></div></div>
      <div className="r"><div className="r"><span className="c move">h</span><span className="c hot move">E</span><span className="c move">l</span><span className="c move">L</span><span className="c hot move">o</span></div></div>
      <div className="lbl">vowels sorted by code, consonants stay put</div>
    </div>
  )
}
