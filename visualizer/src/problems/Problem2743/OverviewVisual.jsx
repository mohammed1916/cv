const css = `
.ov2743{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2743 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2743 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2743 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2743-pulse 2.4s ease-in-out infinite}
.ov2743 .arrow{color:var(--text-dim)}
.ov2743 .lbl{color:var(--text-dim);font-size:12px}
.ov2743 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2743 .bar i{display:block;height:100%;background:var(--primary)}
.ov2743 .move{animation:ov2743-move 2.6s ease-in-out infinite}
.ov2743 .drop{animation:ov2743-drop 2.6s ease-in infinite}
.ov2743 .blink{animation:ov2743-blink 2s steps(2,start) infinite}
@keyframes ov2743-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2743-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2743-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2743-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2743 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2743" role="img" aria-label="Substrings without repeated characters">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot move">a</span><span className="c hot move">b</span><span className="c hot move">c</span><span className="c move">a</span></div></div>
      <div className="r"><span className="c hot">window grows until a repeat appears</span></div>
      <div className="lbl">count windows that stay unique</div>
    </div>
  )
}
