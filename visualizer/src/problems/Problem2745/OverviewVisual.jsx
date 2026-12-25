const css = `
.ov2745{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2745 .goal{color:var(--text-dim);font-size:12px}
.ov2745 .stack{display:grid;justify-items:center}
.ov2745 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2745 .str{display:flex;gap:4px;font-family:monospace;font-size:14px}
.ov2745 .blk{padding:4px 8px;border-radius:5px;border:1px solid var(--border);background:var(--surface2)}
.ov2745 .aa{animation:ov2745-in 9s infinite}
.ov2745 .bb{animation:ov2745-in2 9s infinite}
.ov2745 .ab{animation:ov2745-in3 9s infinite}
.ov2745 .s1{animation:ov2745-s1 9s infinite}
.ov2745 .s2{animation:ov2745-s2 9s infinite}
.ov2745 .s3{animation:ov2745-s3 9s infinite}
@keyframes ov2745-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2745-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2745-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2745-in{0%,5%{opacity:0}15%,100%{opacity:1}}
@keyframes ov2745-in2{0%,25%{opacity:0}35%,100%{opacity:1}}
@keyframes ov2745-in3{0%,45%{opacity:0}55%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2745 *{animation:none!important}.ov2745 .s2,.ov2745 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2745" role="img" aria-label="Building the longest string from AA, BB and AB blocks without three equal letters in a row">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Blocks available: AA, BB and AB</div>
        <div className="s2">Place a block only if it does not create AAA or BBB</div>
        <div className="s3">Track how the string ends, since that decides what can follow</div>
      </div>
      <div className="str"><span className="blk aa">AA</span><span className="blk bb">BB</span><span className="blk ab">AB</span></div>
      <div className="goal">Goal: the longest string built from the blocks</div>
    </div>
  )
}
