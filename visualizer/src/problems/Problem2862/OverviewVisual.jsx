const css = `
.ov2862{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2862 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2862 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2862 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2862-pulse 2.4s ease-in-out infinite}
.ov2862 .arrow{color:var(--text-dim)}
.ov2862 .lbl{color:var(--text-dim);font-size:12px}
.ov2862 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2862 .bar i{display:block;height:100%;background:var(--primary)}
.ov2862 .move{animation:ov2862-move 2.6s ease-in-out infinite}
.ov2862 .drop{animation:ov2862-drop 2.6s ease-in infinite}
.ov2862 .blink{animation:ov2862-blink 2s steps(2,start) infinite}
@keyframes ov2862-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2862-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2862-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2862-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2862 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2862" role="img" aria-label="Complete subset with perfect-square products">
      <style>{css}</style>
      <div className="r"><span className="c hot">2 · 8 = 16 ✓</span></div>
      <div className="r"><span className="c move">group by square-free part</span></div>
      <div className="lbl">indices sharing a square-free key form one group</div>
    </div>
  )
}
