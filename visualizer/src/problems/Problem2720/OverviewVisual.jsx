const css = `
.ov2720{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2720 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2720 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2720 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2720-pulse 2.4s ease-in-out infinite}
.ov2720 .arrow{color:var(--text-dim)}
.ov2720 .lbl{color:var(--text-dim);font-size:12px}
.ov2720 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2720 .bar i{display:block;height:100%;background:var(--primary)}
.ov2720 .move{animation:ov2720-move 2.6s ease-in-out infinite}
.ov2720 .drop{animation:ov2720-drop 2.6s ease-in infinite}
.ov2720 .blink{animation:ov2720-blink 2s steps(2,start) infinite}
@keyframes ov2720-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2720-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2720-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2720-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2720 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2720" role="img" aria-label="Popularity percentage of users">
      <style>{css}</style>
      <div className="r"><span className="c ">user 1</span><span className="c ">user 2</span><span className="c ">user 3</span></div>
      <div className="r"><div className="bar"><i style={{width: '40%'}}></i></div></div>
      <div className="lbl">each user as a share of the other users</div>
    </div>
  )
}
