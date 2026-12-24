const css = `
.ov2852{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2852 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2852 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2852 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2852-pulse 2.4s ease-in-out infinite}
.ov2852 .arrow{color:var(--text-dim)}
.ov2852 .lbl{color:var(--text-dim);font-size:12px}
.ov2852 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2852 .bar i{display:block;height:100%;background:var(--primary)}
.ov2852 .move{animation:ov2852-move 2.6s ease-in-out infinite}
.ov2852 .drop{animation:ov2852-drop 2.6s ease-in infinite}
.ov2852 .blink{animation:ov2852-blink 2s steps(2,start) infinite}
@keyframes ov2852-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2852-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2852-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2852-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2852 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2852" role="img" aria-label="Sum of remoteness of grid cells">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c ">■</span><span className="c hot ">·</span><span className="c ">■</span></div></div>
      <div className="r"><span className="c move">region sizes × outside total</span></div>
      <div className="lbl">label connected groups, then combine their sizes</div>
    </div>
  )
}
