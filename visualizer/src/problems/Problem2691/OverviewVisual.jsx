const css = `
.ov2691{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2691 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2691 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2691 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2691-pulse 2.4s ease-in-out infinite}
.ov2691 .arrow{color:var(--text-dim)}
.ov2691 .lbl{color:var(--text-dim);font-size:12px}
.ov2691 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2691 .bar i{display:block;height:100%;background:var(--primary)}
.ov2691 .move{animation:ov2691-move 2.6s ease-in-out infinite}
.ov2691 .drop{animation:ov2691-drop 2.6s ease-in infinite}
.ov2691 .blink{animation:ov2691-blink 2s steps(2,start) infinite}
@keyframes ov2691-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2691-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2691-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2691-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2691 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2691" role="img" aria-label="Apply update commands on a copy">
      <style>{css}</style>
      <div className="r"><span className="c ">{'{'}a:{'{'}b:1{'}'}{'}'}</span><span className="arrow">→</span><span className="c move">{'{'}$set: 2{'}'}</span><span className="arrow">→</span><span className="c hot">{'{'}a:{'{'}b:2{'}'}{'}'}</span></div>
      <div className="lbl">only the changed path is copied, the rest is shared</div>
    </div>
  )
}
