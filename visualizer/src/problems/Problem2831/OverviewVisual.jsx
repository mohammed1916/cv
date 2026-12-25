const css = `
.ov2831{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2831 .goal{color:var(--text-dim);font-size:12px}
.ov2831 .stack{display:grid;justify-items:center}
.ov2831 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2831 .row{display:flex;gap:4px;align-items:center;font-size:13px;font-family:monospace}
.ov2831 .c{width:24px;padding:3px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2831 .same{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2831-same 9s infinite}
.ov2831 .s1{animation:ov2831-s1 9s infinite}
.ov2831 .s2{animation:ov2831-s2 9s infinite}
.ov2831 .s3{animation:ov2831-s3 9s infinite}
@keyframes ov2831-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2831-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2831-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2831-same{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2831 *{animation:none!important}.ov2831 .s2,.ov2831 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2831" role="img" aria-label="For each value, sliding a window over its positions and keeping the one that holds at most k deletions">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Group the positions of each value</div>
        <div className="s2">Within one group, slide a window; the gaps inside it must total at most k</div>
        <div className="s3">Keep the widest window over all values</div>
      </div>
      <div className="row"><span className="c same">2</span><span className="c">5</span><span className="c same">2</span><span className="c">7</span><span className="c same">2</span></div>
      <div className="goal">Goal: the longest equal subarray after deleting at most k elements</div>
    </div>
  )
}
