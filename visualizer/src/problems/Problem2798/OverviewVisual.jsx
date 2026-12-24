const css = `
.ov2798{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2798 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2798 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2798 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2798-pulse 2.4s ease-in-out infinite}
.ov2798 .arrow{color:var(--text-dim)}
.ov2798 .lbl{color:var(--text-dim);font-size:12px}
.ov2798 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2798 .bar i{display:block;height:100%;background:var(--primary)}
.ov2798 .move{animation:ov2798-move 2.6s ease-in-out infinite}
.ov2798 .drop{animation:ov2798-drop 2.6s ease-in infinite}
.ov2798 .blink{animation:ov2798-blink 2s steps(2,start) infinite}
@keyframes ov2798-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2798-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2798-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2798-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2798 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2798" role="img" aria-label="Count employees meeting an hours target">
      <style>{css}</style>
      <div className="r"><div className="r"><span className="c hot ">40h</span><span className="c hot ">52h</span><span className="c ">36h</span></div></div>
      <div className="r"><span className="c hot">count ≥ target</span></div>
      <div className="lbl">tally workers whose hours reach the goal</div>
    </div>
  )
}
