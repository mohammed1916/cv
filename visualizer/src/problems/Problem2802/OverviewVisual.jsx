const css = `
.ov2802{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2802 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2802 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2802 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2802-pulse 2.4s ease-in-out infinite}
.ov2802 .arrow{color:var(--text-dim)}
.ov2802 .lbl{color:var(--text-dim);font-size:12px}
.ov2802 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2802 .bar i{display:block;height:100%;background:var(--primary)}
.ov2802 .move{animation:ov2802-move 2.6s ease-in-out infinite}
.ov2802 .drop{animation:ov2802-drop 2.6s ease-in infinite}
.ov2802 .blink{animation:ov2802-blink 2s steps(2,start) infinite}
@keyframes ov2802-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2802-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2802-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2802-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2802 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2802" role="img" aria-label="K-th lucky number from 4 and 7">
      <style>{css}</style>
      <div className="r"><span className="c ">4</span></div>
      <div className="r"><span className="c hot">binary of k+1 → digits</span></div>
      <div className="lbl">the binary counter maps each bit to 4 or 7</div>
    </div>
  )
}
