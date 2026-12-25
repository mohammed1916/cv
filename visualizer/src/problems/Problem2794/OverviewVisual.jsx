const css = `
.ov2794{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2794 .goal{color:var(--text-dim);font-size:12px}
.ov2794 .stack{display:grid;justify-items:center}
.ov2794 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2794 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2794 .pair{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2);font-family:monospace}
.ov2794 .hit{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2794-hit 9s infinite}
.ov2794 .s1{animation:ov2794-s1 9s infinite}
.ov2794 .s2{animation:ov2794-s2 9s infinite}
.ov2794 .s3{animation:ov2794-s3 9s infinite}
@keyframes ov2794-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2794-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2794-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2794-hit{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2794 *{animation:none!important}.ov2794 .s2,.ov2794 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2794" role="img" aria-label="Pairing the key at each position with the value at the same position">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Read keys and values side by side</div>
        <div className="s2">Pair the key at index i with the value at index i</div>
        <div className="s3">Later duplicate keys overwrite earlier ones</div>
      </div>
      <div className="row"><span className="pair">"a"</span><span>↔</span><span className="pair hit">1</span><span className="pair">"b"</span><span>↔</span><span className="pair">2</span></div>
      <div className="goal">Goal: one object built from the two arrays</div>
    </div>
  )
}
