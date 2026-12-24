const css = `
.ov2686{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2686 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2686 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2686 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2686-pulse 2.4s ease-in-out infinite}
.ov2686 .arrow{color:var(--text-dim)}
.ov2686 .lbl{color:var(--text-dim);font-size:12px}
.ov2686 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2686 .bar i{display:block;height:100%;background:var(--primary)}
.ov2686 .move{animation:ov2686-move 2.6s ease-in-out infinite}
.ov2686 .drop{animation:ov2686-drop 2.6s ease-in infinite}
.ov2686 .blink{animation:ov2686-blink 2s steps(2,start) infinite}
@keyframes ov2686-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2686-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2686-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2686-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2686 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2686" role="img" aria-label="Share of same-day deliveries per order date">
      <style>{css}</style>
      <div className="lbl">Group orders by date, then count the ones delivered on the preferred day</div>
      <div className="r"><div style={{display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center'}}><div className="r"><span className="c ">Mon</span><span className="c hot ">✓</span><span className="c hot ">✓</span><span className="c ">·</span></div></div><span className="arrow">→</span><div className="bar"><i style={{width: '67%'}}></i></div></div>
      <div className="r"><div style={{display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center'}}><div className="r"><span className="c ">Tue</span><span className="c ">·</span><span className="c hot ">✓</span></div></div><span className="arrow">→</span><div className="bar"><i style={{width: '33%'}}></i></div></div>
      <div className="lbl">immediate ÷ all orders for that date</div>
    </div>
  )
}
