const css = `
.ov2834{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2834 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2834 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2834 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2834-pulse 2.4s ease-in-out infinite}
.ov2834 .arrow{color:var(--text-dim)}
.ov2834 .lbl{color:var(--text-dim);font-size:12px}
.ov2834 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2834 .bar i{display:block;height:100%;background:var(--primary)}
.ov2834 .move{animation:ov2834-move 2.6s ease-in-out infinite}
.ov2834 .drop{animation:ov2834-drop 2.6s ease-in infinite}
.ov2834 .blink{animation:ov2834-blink 2s steps(2,start) infinite}
@keyframes ov2834-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2834-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2834-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2834-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2834 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2834" role="img" aria-label="Smallest beautiful array sum">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot move">1</span><span className="c hot move">2</span><span className="c hot move">4</span></div></div>
      <div className="r"><span className="c hot">no pair sums to target</span></div>
      <div className="lbl">pick the smallest values with no forbidden pair</div>
    </div>
  )
}
