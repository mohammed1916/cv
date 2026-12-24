const css = `
.ov2839{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2839 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2839 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2839 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2839-pulse 2.4s ease-in-out infinite}
.ov2839 .arrow{color:var(--text-dim)}
.ov2839 .lbl{color:var(--text-dim);font-size:12px}
.ov2839 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2839 .bar i{display:block;height:100%;background:var(--primary)}
.ov2839 .move{animation:ov2839-move 2.6s ease-in-out infinite}
.ov2839 .drop{animation:ov2839-drop 2.6s ease-in infinite}
.ov2839 .blink{animation:ov2839-blink 2s steps(2,start) infinite}
@keyframes ov2839-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2839-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2839-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2839-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2839 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2839" role="img" aria-label="Two-step swap equality for four letters">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot move">a</span><span className="c move">b</span><span className="c hot move">c</span><span className="c move">d</span></div></div>
      <div className="r"><span className="c hot">swap positions two apart</span></div>
      <div className="lbl">check whether swaps can match the two strings</div>
    </div>
  )
}
