const css = `
.ov2815{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2815 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2815 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2815 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2815-pulse 2.4s ease-in-out infinite}
.ov2815 .arrow{color:var(--text-dim)}
.ov2815 .lbl{color:var(--text-dim);font-size:12px}
.ov2815 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2815 .bar i{display:block;height:100%;background:var(--primary)}
.ov2815 .move{animation:ov2815-move 2.6s ease-in-out infinite}
.ov2815 .drop{animation:ov2815-drop 2.6s ease-in infinite}
.ov2815 .blink{animation:ov2815-blink 2s steps(2,start) infinite}
@keyframes ov2815-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2815-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2815-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2815-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2815 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2815" role="img" aria-label="Max pair sum with equal largest digit">
      <style>{css}</style>
      <div className="r"><span className="c ">51</span></div>
      <div className="r"><span className="c move">same largest digit 5</span></div>
      <div className="lbl">pair numbers that share their largest digit</div>
    </div>
  )
}
