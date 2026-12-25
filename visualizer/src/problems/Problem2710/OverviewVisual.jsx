const css = `
.ov2710{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2710 .goal{color:var(--text-dim);font-size:12px}
.ov2710 .stack{display:grid;justify-items:center}
.ov2710 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2710 .strip{display:flex;gap:4px;font-family:monospace;font-size:15px}
.ov2710 .ch{width:24px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2710 .zero{animation:ov2710-zero 9s infinite}
.ov2710 .z1{animation-delay:0s}
.ov2710 .z2{animation-delay:0.6s}
.ov2710 .s1{animation:ov2710-s1 9s infinite}
.ov2710 .s2{animation:ov2710-s2 9s infinite}
.ov2710 .s3{animation:ov2710-s3 9s infinite}
@keyframes ov2710-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2710-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2710-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2710-zero{0%,30%{opacity:1;border-color:var(--border)}40%,100%{opacity:.25;border-color:var(--primary)}}
@media (prefers-reduced-motion: reduce){.ov2710 *{animation:none!important}.ov2710 .s2,.ov2710 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2710" role="img" aria-label="Cutting trailing zeros from the end of a digit string">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Start at the last character</div>
        <div className="s2">While it is a 0, step left and drop it</div>
        <div className="s3">Stop at the first non-zero digit and keep everything before it</div>
      </div>
      <div className="strip"><span className="ch">5</span><span className="ch">1</span><span className="ch">2</span><span className="ch zero z1">0</span><span className="ch zero z2">0</span></div>
      <div className="goal">Goal: the string with its trailing zeros removed</div>
    </div>
  )
}
