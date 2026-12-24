const css = `
.ov2770{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2770 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2770 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2770 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2770-pulse 2.4s ease-in-out infinite}
.ov2770 .arrow{color:var(--text-dim)}
.ov2770 .lbl{color:var(--text-dim);font-size:12px}
.ov2770 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2770 .bar i{display:block;height:100%;background:var(--primary)}
.ov2770 .move{animation:ov2770-move 2.6s ease-in-out infinite}
.ov2770 .drop{animation:ov2770-drop 2.6s ease-in infinite}
.ov2770 .blink{animation:ov2770-blink 2s steps(2,start) infinite}
@keyframes ov2770-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2770-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2770-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2770-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2770 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2770" role="img" aria-label="Maximum jumps to the last index">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot move">0</span><span className="c hot move">3</span><span className="c move">1</span><span className="c hot move">5</span></div></div>
      <div className="r"><span className="c hot">best jump count so far</span></div>
      <div className="lbl">track most jumps reaching each index</div>
    </div>
  )
}
