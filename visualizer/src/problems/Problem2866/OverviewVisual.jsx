const css = `
.ov2866{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2866 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2866 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2866 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2866-pulse 2.4s ease-in-out infinite}
.ov2866 .arrow{color:var(--text-dim)}
.ov2866 .lbl{color:var(--text-dim);font-size:12px}
.ov2866 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2866 .bar i{display:block;height:100%;background:var(--primary)}
.ov2866 .move{animation:ov2866-move 2.6s ease-in-out infinite}
.ov2866 .drop{animation:ov2866-drop 2.6s ease-in infinite}
.ov2866 .blink{animation:ov2866-blink 2s steps(2,start) infinite}
@keyframes ov2866-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2866-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2866-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2866-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2866 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2866" role="img" aria-label="Mountain-shaped heights for a long array">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c move">2</span><span className="c move">4</span><span className="c hot move">6</span><span className="c move">4</span><span className="c move">2</span></div></div>
      <div className="r"><span className="c hot">stacks from the peak outward</span></div>
      <div className="lbl">choose the peak, fill outward with max heights</div>
    </div>
  )
}
