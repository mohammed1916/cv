const css = `
.ov2856{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2856 .goal{color:var(--text-dim);font-size:12px}
.ov2856 .stack{display:grid;justify-items:center}
.ov2856 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2856 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2856 .c{width:24px;padding:3px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2856 .maj{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2856-maj 9s infinite}
.ov2856 .s1{animation:ov2856-s1 9s infinite}
.ov2856 .s2{animation:ov2856-s2 9s infinite}
.ov2856 .s3{animation:ov2856-s3 9s infinite}
@keyframes ov2856-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2856-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2856-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2856-maj{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2856 *{animation:none!important}.ov2856 .s2,.ov2856 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2856" role="img" aria-label="Pairing up values in a sorted array, where a value filling more than half the slots forces leftovers">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">The array is sorted, so equal values sit in one block</div>
        <div className="s2">If one value fills more than half, it can pair only with others, leaving leftovers</div>
        <div className="s3">Otherwise every element pairs off, and only the parity of n remains</div>
      </div>
      <div className="row"><span className="c">1</span><span className="c maj">2</span><span className="c maj">2</span><span className="c maj">2</span><span className="c">5</span></div>
      <div className="goal">Goal: the smallest possible length after pair removals</div>
    </div>
  )
}
