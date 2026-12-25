const css = `
.ov2687{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2687 .goal{color:var(--text-dim);font-size:12px}
.ov2687 .stack{display:grid;justify-items:center}
.ov2687 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2687 .tbl{display:grid;grid-template-columns:70px 110px;gap:3px 10px;font-size:12px}
.ov2687 .tbl b{color:var(--text-dim);font-weight:500}
.ov2687 .best{color:var(--primary);font-weight:600;animation:ov2687-glow 9s infinite}
.ov2687 .s1{animation:ov2687-s1 9s infinite}
.ov2687 .s2{animation:ov2687-s2 9s infinite}
.ov2687 .s3{animation:ov2687-s3 9s infinite}
@keyframes ov2687-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2687-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2687-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2687-glow{0%,30%{opacity:.35}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2687 *{animation:none!important}.ov2687 .s2,.ov2687 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2687" role="img" aria-label="Latest end time per bike, newest first">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each ride row has a bike and an end time</div>
        <div className="s2">Keep only the latest end time seen for each bike</div>
        <div className="s3">Sort the bikes so the newest finish comes first</div>
      </div>
      <div className="tbl">
        <b>bike</b><b>latest end</b>
        <span>B7</span><span className="best">09:40</span>
        <span>B2</span><span>08:15</span>
        <span>B9</span><span>07:05</span>
      </div>
      <div className="goal">Goal: one row per bike, newest end time first</div>
    </div>
  )
}
