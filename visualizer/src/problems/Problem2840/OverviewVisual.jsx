const css = `
.ov2840{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2840 .goal{color:var(--text-dim);font-size:12px}
.ov2840 .stack{display:grid;justify-items:center}
.ov2840 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2840 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2840 .c{width:24px;padding:3px 0;text-align:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2840 .even{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2840-even 9s infinite}
.ov2840 .s1{animation:ov2840-s1 9s infinite}
.ov2840 .s2{animation:ov2840-s2 9s infinite}
.ov2840 .s3{animation:ov2840-s3 9s infinite}
@keyframes ov2840-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2840-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2840-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2840-even{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2840 *{animation:none!important}.ov2840 .s2,.ov2840 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2840" role="img" aria-label="Sorting the letters at even and odd positions separately and comparing them">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Split each string into its even-position and odd-position letters</div>
        <div className="s2">Sort each group, since swaps stay inside their parity class</div>
        <div className="s3">Equal sorted groups mean the strings can match</div>
      </div>
      <div className="row"><span className="c even">a</span><span className="c">b</span><span className="c even">c</span><span className="c">d</span></div>
      <div className="goal">Goal: true if the two strings can be made equal with those swaps</div>
    </div>
  )
}
