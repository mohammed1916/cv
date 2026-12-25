const css = `
.ov2796{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2796 .goal{color:var(--text-dim);font-size:12px}
.ov2796 .stack{display:grid;justify-items:center}
.ov2796 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2796 .row{display:flex;gap:4px;align-items:center;font-size:13px;font-family:monospace}
.ov2796 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2796 .add{color:var(--primary);font-weight:600;animation:ov2796-add 9s steps(3,end) infinite}
.ov2796 .s1{animation:ov2796-s1 9s infinite}
.ov2796 .s2{animation:ov2796-s2 9s infinite}
.ov2796 .s3{animation:ov2796-s3 9s infinite}
@keyframes ov2796-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2796-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2796-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2796-add{0%,30%{opacity:.3}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2796 *{animation:none!important}.ov2796 .s2,.ov2796 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2796" role="img" aria-label="Appending a copy of the same text once per repetition">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start with an empty result</div>
        <div className="s2">Append one copy of the text for each repetition</div>
        <div className="s3">Return the combined text</div>
      </div>
      <div className="row"><span className="c">ab</span><span className="add">+ ab</span><span className="add">+ ab</span><span>= ababab</span></div>
      <div className="goal">Goal: the text repeated the requested number of times</div>
    </div>
  )
}
