const css = `
.ov2729{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2729 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2729 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2729 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2729-pulse 2.4s ease-in-out infinite}
.ov2729 .arrow{color:var(--text-dim)}
.ov2729 .lbl{color:var(--text-dim);font-size:12px}
.ov2729 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2729 .bar i{display:block;height:100%;background:var(--primary)}
.ov2729 .move{animation:ov2729-move 2.6s ease-in-out infinite}
.ov2729 .drop{animation:ov2729-drop 2.6s ease-in infinite}
.ov2729 .blink{animation:ov2729-blink 2s steps(2,start) infinite}
@keyframes ov2729-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2729-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2729-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2729-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2729 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2729" role="img" aria-label="Concatenate n, 2n and 3n to get digits 1 to 9">
      <style>{css}</style>
      <div className="r"><span className="c ">192</span><span className="c move">384</span><span className="c ">576</span></div>
      <div className="r"><span className="c hot">digits 1 to 9 each once?</span></div>
      <div className="lbl">check the joined digits form a pandigital set</div>
    </div>
  )
}
