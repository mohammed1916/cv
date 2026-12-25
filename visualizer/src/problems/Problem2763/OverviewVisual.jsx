const css = `
.ov2763{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2763 .goal{color:var(--text-dim);font-size:12px}
.ov2763 .stack{display:grid;justify-items:center}
.ov2763 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2763 .sorted{display:flex;gap:4px;align-items:center;font-size:12px}
.ov2763 .v{padding:4px 7px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2763 .gap{color:var(--primary);font-weight:600;opacity:0;animation:ov2763-gap 9s infinite}
.ov2763 .s1{animation:ov2763-s1 9s infinite}
.ov2763 .s2{animation:ov2763-s2 9s infinite}
.ov2763 .s3{animation:ov2763-s3 9s infinite}
@keyframes ov2763-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2763-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2763-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2763-gap{0%,30%{opacity:0}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2763 *{animation:none!important}.ov2763 .s2,.ov2763 .s3{display:none}.ov2763 .gap{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2763" role="img" aria-label="Imbalance of a subarray counted from gaps larger than one in its sorted values">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Take a subarray and sort its values</div>
        <div className="s2">Count the neighbouring pairs whose gap is larger than 1</div>
        <div className="s3">Sum that count over every subarray</div>
      </div>
      <div className="sorted"><span className="v">1</span><span className="v">2</span><span className="gap">⟷ gap 3</span><span className="v">5</span><span className="v">6</span></div>
      <div className="goal">Goal: the total imbalance over all subarrays</div>
    </div>
  )
}
