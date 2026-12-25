const css = `
.ov2767{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2767 .goal{color:var(--text-dim);font-size:12px}
.ov2767 .stack{display:grid;justify-items:center}
.ov2767 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2767 .bits{display:flex;gap:3px;font-family:monospace;font-size:14px}
.ov2767 .b{padding:2px 5px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2767 .piece{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2767-piece 9s infinite}
.ov2767 .s1{animation:ov2767-s1 9s infinite}
.ov2767 .s2{animation:ov2767-s2 9s infinite}
.ov2767 .s3{animation:ov2767-s3 9s infinite}
@keyframes ov2767-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2767-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2767-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2767-piece{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2767 *{animation:none!important}.ov2767 .s2,.ov2767 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2767" role="img" aria-label="Cutting a binary string into beautiful pieces that are powers of five">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">A piece is beautiful if it is a binary number with no leading zero that is a power of 5</div>
        <div className="s2">Find the cut points that give pieces with the fewest count</div>
        <div className="s3">A DP over prefix positions keeps the minimum pieces that end there</div>
      </div>
      <div className="bits"><span className="b piece">101</span><span className="b">1</span><span className="b">00</span></div>
      <div className="goal">Goal: the fewest beautiful pieces, or -1 if the string cannot be cut</div>
    </div>
  )
}
