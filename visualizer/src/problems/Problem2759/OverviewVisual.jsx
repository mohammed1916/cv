const css = `
.ov2759{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2759 .goal{color:var(--text-dim);font-size:12px}
.ov2759 .stack{display:grid;justify-items:center}
.ov2759 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2759 .str{display:flex;gap:3px;font-family:monospace;font-size:14px;align-items:center}
.ov2759 .c{padding:2px 6px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2759 .open{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2759-open 9s infinite}
.ov2759 .depth{font-size:12px;color:var(--primary);font-weight:600;opacity:0;animation:ov2759-depth 9s infinite}
.ov2759 .s1{animation:ov2759-s1 9s infinite}
.ov2759 .s2{animation:ov2759-s2 9s infinite}
.ov2759 .s3{animation:ov2759-s3 9s infinite}
@keyframes ov2759-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2759-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2759-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2759-open{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2759-depth{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2759 *{animation:none!important}.ov2759 .s2,.ov2759 .s3{display:none}.ov2759 .depth{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2759" role="img" aria-label="Tracking bracket depth while reading a JSON string from left to right">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Read the text one character at a time</div>
        <div className="s2">Each opening bracket increases the depth; each closing one decreases it</div>
        <div className="s3">When the depth returns to zero, the value is complete and can be built</div>
      </div>
      <div className="str"><span className="c open">{'{'}</span><span className="c">"a"</span><span>:</span><span className="c">1</span><span className="c open">{'}'}</span></div>
      <div className="depth">depth 1 → 0: object complete</div>
      <div className="goal">Goal: the parsed value that matches the JSON text</div>
    </div>
  )
}
