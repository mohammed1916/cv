const css = `
.ov2747{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2747 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2747 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2747 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2747-pulse 2.4s ease-in-out infinite}
.ov2747 .arrow{color:var(--text-dim)}
.ov2747 .lbl{color:var(--text-dim);font-size:12px}
.ov2747 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2747 .bar i{display:block;height:100%;background:var(--primary)}
.ov2747 .move{animation:ov2747-move 2.6s ease-in-out infinite}
.ov2747 .drop{animation:ov2747-drop 2.6s ease-in infinite}
.ov2747 .blink{animation:ov2747-blink 2s steps(2,start) infinite}
@keyframes ov2747-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2747-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2747-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2747-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2747 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2747" role="img" aria-label="Servers with no requests in a time window">
      <style>{css}</style>
      <div className="r"><span className="c ">S1 req at 5</span><span className="c ">S2 req at 8</span></div>
      <div className="r"><span className="c move">window ending at t</span><span className="c hot">count idle servers</span></div>
      <div className="lbl">servers silent for the whole window are counted</div>
    </div>
  )
}
