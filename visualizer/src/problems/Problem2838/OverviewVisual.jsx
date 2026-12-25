const css = `
.ov2838{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2838 .goal{color:var(--text-dim);font-size:12px}
.ov2838 .stack{display:grid;justify-items:center}
.ov2838 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2838 .row{display:flex;gap:6px;align-items:center;font-size:12px}
.ov2838 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2838 .hero{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2838-hero 9s infinite}
.ov2838 .s1{animation:ov2838-s1 9s infinite}
.ov2838 .s2{animation:ov2838-s2 9s infinite}
.ov2838 .s3{animation:ov2838-s3 9s infinite}
@keyframes ov2838-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2838-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2838-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2838-hero{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2838 *{animation:none!important}.ov2838 .s2,.ov2838 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2838" role="img" aria-label="Sorting monsters by strength and binary searching how many each hero can beat using coin prefix sums">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Sort the monsters by strength and build a prefix sum of their coins</div>
        <div className="s2">Each hero binary searches the largest prefix of monsters it can beat</div>
        <div className="s3">The coins for that prefix come from the prefix sum in one lookup</div>
      </div>
      <div className="row"><span className="c">strength 3 → 2 beatable</span><span className="c hero">prefix coins 5</span></div>
      <div className="goal">Goal: the maximum coins each hero can collect</div>
    </div>
  )
}
