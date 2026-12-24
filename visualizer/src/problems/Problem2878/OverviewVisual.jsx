const css = `
.ov2878{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2878 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2878 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2878 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2878-pulse 2.4s ease-in-out infinite}
.ov2878 .arrow{color:var(--text-dim)}
.ov2878 .lbl{color:var(--text-dim);font-size:12px}
.ov2878 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2878 .bar i{display:block;height:100%;background:var(--primary)}
.ov2878 .move{animation:ov2878-move 2.6s ease-in-out infinite}
.ov2878 .drop{animation:ov2878-drop 2.6s ease-in infinite}
.ov2878 .blink{animation:ov2878-blink 2s steps(2,start) infinite}
@keyframes ov2878-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2878-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2878-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2878-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2878 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2878" role="img" aria-label="Size of a table as rows and columns">
      <style>{css}</style>
      <div className="r"><span className="c hot">3 rows</span><span className="c move">× 2 columns</span></div>
      <div className="lbl">return the pair (rows, columns)</div>
    </div>
  )
}
