const css = `
.ov2775{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2775 .goal{color:var(--text-dim);font-size:12px}
.ov2775 .stack{display:grid;justify-items:center}
.ov2775 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2775 .tree{display:flex;flex-direction:column;align-items:center;gap:4px;font-family:monospace;font-size:12px}
.ov2775 .leaf{padding:2px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2775 .undef{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2775-undef 9s infinite}
.ov2775 .s1{animation:ov2775-s1 9s infinite}
.ov2775 .s2{animation:ov2775-s2 9s infinite}
.ov2775 .s3{animation:ov2775-s3 9s infinite}
@keyframes ov2775-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2775-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2775-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2775-undef{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2775 *{animation:none!important}.ov2775 .s2,.ov2775 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2775" role="img" aria-label="Walking nested values and replacing each undefined with null">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Visit each nested object and array</div>
        <div className="s2">Each undefined leaf is replaced with null</div>
        <div className="s3">Every other value is kept exactly as it is</div>
      </div>
      <div className="tree"><span className="leaf">{'{ a: undefined,'}</span><span className="leaf undef">[undefined → null]</span><span className="leaf">b: 2 {'}'}</span></div>
      <div className="goal">Goal: the same structure with undefined turned into null</div>
    </div>
  )
}
