const css = `
.ov2752{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2752 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2752 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2752 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2752-pulse 2.4s ease-in-out infinite}
.ov2752 .arrow{color:var(--text-dim)}
.ov2752 .lbl{color:var(--text-dim);font-size:12px}
.ov2752 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2752 .bar i{display:block;height:100%;background:var(--primary)}
.ov2752 .move{animation:ov2752-move 2.6s ease-in-out infinite}
.ov2752 .drop{animation:ov2752-drop 2.6s ease-in infinite}
.ov2752 .blink{animation:ov2752-blink 2s steps(2,start) infinite}
@keyframes ov2752-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2752-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2752-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2752-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2752 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2752" role="img" aria-label="Longest run of consecutive transaction days">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">Mon</span><span className="c hot ">Tue</span><span className="c hot ">Wed</span><span className="c ">Fri</span></div></div>
      <div className="r"><span className="c hot">streak of 3 days</span></div>
      <div className="lbl">group consecutive dates, keep the longest streak</div>
    </div>
  )
}
