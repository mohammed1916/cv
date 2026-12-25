const css = `
.ov2744{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2744 .goal{color:var(--text-dim);font-size:12px}
.ov2744 .stack{display:grid;justify-items:center}
.ov2744 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2744 .row{display:flex;gap:8px;align-items:center;font-size:13px}
.ov2744 .w{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2);font-family:monospace}
.ov2744 .pair{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2744-pair 9s infinite}
.ov2744 .cnt{color:var(--primary);font-weight:600;opacity:0;animation:ov2744-cnt 9s infinite}
.ov2744 .s1{animation:ov2744-s1 9s infinite}
.ov2744 .s2{animation:ov2744-s2 9s infinite}
.ov2744 .s3{animation:ov2744-s3 9s infinite}
@keyframes ov2744-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2744-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2744-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2744-pair{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2744-cnt{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2744 *{animation:none!important}.ov2744 .s2,.ov2744 .s3{display:none}.ov2744 .cnt{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2744" role="img" aria-label="Pairing two-letter words where one is the reverse of the other">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each word is a two-letter string</div>
        <div className="s2">Look for a later word equal to this word reversed</div>
        <div className="s3">Each matched pair is counted once; words are used once</div>
      </div>
      <div className="row"><span className="w pair">ab</span><span>with</span><span className="w pair">ba</span></div>
      <div className="cnt">1 pair found</div>
      <div className="goal">Goal: the maximum number of such pairs</div>
    </div>
  )
}
