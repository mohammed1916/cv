const css = `
.ov2732{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2732 .goal{color:var(--text-dim);font-size:12px}
.ov2732 .stack{display:grid;justify-items:center}
.ov2732 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2732 .grid{display:grid;grid-template-columns:repeat(4,26px);gap:3px;font-family:monospace;font-size:12px}
.ov2732 .g{height:24px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:3px;background:var(--surface2)}
.ov2732 .pick{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2732-pick 9s infinite}
.ov2732 .s1{animation:ov2732-s1 9s infinite}
.ov2732 .s2{animation:ov2732-s2 9s infinite}
.ov2732 .s3{animation:ov2732-s3 9s infinite}
@keyframes ov2732-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2732-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2732-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2732-pick{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2732 *{animation:none!important}.ov2732 .s2,.ov2732 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2732" role="img" aria-label="Finding a row whose columns are all zero, or two rows with no shared column">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each row becomes a bitmask of its columns (at most five)</div>
        <div className="s2">A good subset is one all-zero row, or two rows whose masks share no bit</div>
        <div className="s3">Look up a complementary mask to find the pair quickly</div>
      </div>
      <div className="grid">
        {[1,0,1,0, 0,1,0,1, 1,1,0,0, 0,0,1,0].map((v, i) => <span key={i} className={`g ${i < 4 ? 'pick' : ''}`}>{v}</span>)}
      </div>
      <div className="goal">Goal: indices of a good subset of rows, or none</div>
    </div>
  )
}
