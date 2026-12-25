const css = `
.ov2738{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2738 .goal{color:var(--text-dim);font-size:12px}
.ov2738 .stack{display:grid;justify-items:center}
.ov2738 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2738 .words{display:flex;gap:4px;font-size:12px;flex-wrap:wrap;justify-content:center;max-width:300px}
.ov2738 .w{padding:3px 7px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2738 .hit{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2738-hit 9s infinite}
.ov2738 .cnt{font-size:12px;color:var(--primary);font-weight:600;opacity:0;animation:ov2738-cnt 9s infinite}
.ov2738 .s1{animation:ov2738-s1 9s infinite}
.ov2738 .s2{animation:ov2738-s2 9s infinite}
.ov2738 .s3{animation:ov2738-s3 9s infinite}
@keyframes ov2738-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2738-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2738-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2738-hit{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2738-cnt{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2738 *{animation:none!important}.ov2738 .s2,.ov2738 .s3{display:none}.ov2738 .cnt{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2738" role="img" aria-label="Splitting invented text into words and counting one target word">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each file's text is split into whole words</div>
        <div className="s2">Compare each word with the target and count the matches</div>
        <div className="s3">Matches are counted per file, not across the whole text</div>
      </div>
      <div className="words"><span className="w">red</span><span className="w hit">cat</span><span className="w">sat</span><span className="w hit">cat</span></div>
      <div className="cnt">'cat' occurs 2 times</div>
      <div className="goal">Goal: the number of whole-word occurrences of the target</div>
    </div>
  )
}
