const css = `
.ov2811{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2811 .goal{color:var(--text-dim);font-size:12px}
.ov2811 .stack{display:grid;justify-items:center}
.ov2811 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2811 .row{display:flex;gap:6px;align-items:center;font-size:13px;font-family:monospace}
.ov2811 .c{padding:4px 8px;border:1px solid var(--border);border-radius:5px;background:var(--surface2)}
.ov2811 .pair{border-color:var(--primary);color:var(--primary);font-weight:600;animation:ov2811-pair 9s infinite}
.ov2811 .s1{animation:ov2811-s1 9s infinite}
.ov2811 .s2{animation:ov2811-s2 9s infinite}
.ov2811 .s3{animation:ov2811-s3 9s infinite}
@keyframes ov2811-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2811-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2811-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2811-pair{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2811 *{animation:none!important}.ov2811 .s2,.ov2811 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2811" role="img" aria-label="Checking whether an array can be split when one neighbouring pair sums to at least m">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Arrays of length 1 or 2 can always be split</div>
        <div className="s2">Otherwise one adjacent pair with a sum of at least m is enough to start</div>
        <div className="s3">Check each adjacent pair once</div>
      </div>
      <div className="row"><span className="c">2</span><span className="c pair">3 + 4 ≥ m</span><span className="c">1</span></div>
      <div className="goal">Goal: true if the array can be split into pieces following the rule</div>
    </div>
  )
}
