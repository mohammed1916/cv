const css = `
.ov2822{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2822 .goal{color:var(--text-dim);font-size:12px}
.ov2822 .stack{display:grid;justify-items:center}
.ov2822 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2822 .cols{display:flex;gap:20px;font-size:12px;align-items:center}
.ov2822 .col{display:flex;flex-direction:column;gap:4px}
.ov2822 .r{padding:3px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2822 .swap{border-color:var(--primary);color:var(--primary);animation:ov2822-swap 9s infinite}
.ov2822 .s1{animation:ov2822-s1 9s infinite}
.ov2822 .s2{animation:ov2822-s2 9s infinite}
.ov2822 .s3{animation:ov2822-s3 9s infinite}
@keyframes ov2822-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2822-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2822-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2822-swap{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2822 *{animation:none!important}.ov2822 .s2,.ov2822 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2822" role="img" aria-label="Swapping keys and values of an object, collecting keys that share a value into a list">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each key becomes a value, and each value becomes a key</div>
        <div className="s2">Values that repeat collect all their keys into one list</div>
        <div className="s3">Keys that map to a shared value end up in the same array</div>
      </div>
      <div className="cols">
        <div className="col"><span className="r">a: 1</span><span className="r">b: 2</span><span className="r swap">c: 1</span></div>
        <div className="col"><span className="r swap">1: [a, c]</span><span className="r">2: [b]</span></div>
      </div>
      <div className="goal">Goal: an inverted object whose values are key lists where needed</div>
    </div>
  )
}
