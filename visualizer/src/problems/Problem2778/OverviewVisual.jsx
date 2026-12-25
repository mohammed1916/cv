const css = `
.ov2778{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2778 .goal{color:var(--text-dim);font-size:12px}
.ov2778 .stack{display:grid;justify-items:center}
.ov2778 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2778 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2778 .i{width:40px;padding:4px 0;text-align:center;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2778 .sp{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2778-sp 9s infinite}
.ov2778 .sq{color:var(--primary);font-weight:600;opacity:0;animation:ov2778-sq 9s infinite}
.ov2778 .s1{animation:ov2778-s1 9s infinite}
.ov2778 .s2{animation:ov2778-s2 9s infinite}
.ov2778 .s3{animation:ov2778-s3 9s infinite}
@keyframes ov2778-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2778-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2778-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2778-sp{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2778-sq{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2778 *{animation:none!important}.ov2778 .s2,.ov2778 .s3{display:none}.ov2778 .sq{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2778" role="img" aria-label="Summing squares of elements at special 1-indexed positions">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Positions are numbered from 1; a position is special when it divides n</div>
        <div className="s2">Pick out the values at those special positions</div>
        <div className="s3">Add the square of each picked value</div>
      </div>
      <div className="row"><span className="i sp">1 · 3</span><span className="i sp">2 · 5</span><span className="i">3 · 4</span><span className="i sp">4 · 2</span></div>
      <div className="sq">n = 4: positions 1, 2, 4 divide 4 → 3² + 5² + 2² = 38</div>
      <div className="goal">Goal: the sum of squares of values at special positions</div>
    </div>
  )
}
