const css = `
.ov2845{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2845 .goal{color:var(--text-dim);font-size:12px}
.ov2845 .stack{display:grid;justify-items:center}
.ov2845 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2845 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2845 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2845 .hit{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2845-hit 9s infinite}
.ov2845 .s1{animation:ov2845-s1 9s infinite}
.ov2845 .s2{animation:ov2845-s2 9s infinite}
.ov2845 .s3{animation:ov2845-s3 9s infinite}
@keyframes ov2845-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2845-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2845-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2845-hit{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2845 *{animation:none!important}.ov2845 .s2,.ov2845 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2845" role="img" aria-label="Keeping prefix counts modulo the value and looking up earlier prefixes with the needed residue">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each index counts as interesting when its count meets the rule modulo m</div>
        <div className="s2">Track prefix residues in a table as you scan</div>
        <div className="s3">For each index, look up how many earlier prefixes give the needed residue</div>
      </div>
      <div className="row"><span className="c">prefix 4 (mod 3)</span><span className="c hit">lookup residue 1: 2 earlier</span></div>
      <div className="goal">Goal: the number of interesting subarrays</div>
    </div>
  )
}
