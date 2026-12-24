const css = `
.ov2744{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--text);font-size:13px;padding:8px}
.ov2744 .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}
.ov2744 .c{min-width:34px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center}
.ov2744 .hot{border-color:var(--primary);background:var(--primary-glow);animation:ov2744-pulse 2.4s ease-in-out infinite}
.ov2744 .arrow{color:var(--text-dim)}
.ov2744 .lbl{color:var(--text-dim);font-size:12px}
.ov2744 .bar{width:180px;height:8px;border-radius:4px;background:var(--surface2);border:1px solid var(--border);overflow:hidden}
.ov2744 .bar i{display:block;height:100%;background:var(--primary)}
.ov2744 .move{animation:ov2744-move 2.6s ease-in-out infinite}
.ov2744 .drop{animation:ov2744-drop 2.6s ease-in infinite}
.ov2744 .blink{animation:ov2744-blink 2s steps(2,start) infinite}
@keyframes ov2744-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ov2744-move{0%{transform:translateX(0)}50%{transform:translateX(16px)}100%{transform:translateX(0)}}
@keyframes ov2744-drop{0%{transform:translateY(-10px);opacity:0}40%,100%{transform:translateY(0);opacity:1}}
@keyframes ov2744-blink{0%,100%{opacity:1}50%{opacity:0.25}}
@media (prefers-reduced-motion: reduce){.ov2744 *{animation:none!important}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2744" role="img" aria-label="Pairs of reversed two-letter words">
      <style>{css}</style>
      <div className="r"><span className="c ">ab</span><span className="c hot">ba</span><span className="arrow">→</span><span className="c move">pair</span></div>
      <div className="r"><span className="c ">cd</span><span className="c hot">dc</span><span className="arrow">→</span><span className="c move">pair</span></div>
      <div className="lbl">count each word whose reverse is also present</div>
    </div>
  )
}
