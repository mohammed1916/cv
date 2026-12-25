const css = `
.ov2722{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2722 .goal{color:var(--text-dim);font-size:12px}
.ov2722 .stack{display:grid;justify-items:center}
.ov2722 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2722 .cols{display:flex;gap:24px;font-size:12px;align-items:flex-start}
.ov2722 .col{display:flex;flex-direction:column;gap:4px}
.ov2722 .r{padding:3px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2722 .hit{border-color:var(--primary);color:var(--primary);animation:ov2722-hit 9s infinite}
.ov2722 .merged{color:var(--primary);font-weight:600;opacity:0;animation:ov2722-m 9s infinite}
.ov2722 .s1{animation:ov2722-s1 9s infinite}
.ov2722 .s2{animation:ov2722-s2 9s infinite}
.ov2722 .s3{animation:ov2722-s3 9s infinite}
@keyframes ov2722-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2722-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2722-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2722-hit{0%,30%{opacity:.4}40%,100%{opacity:1}}
@keyframes ov2722-m{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2722 *{animation:none!important}.ov2722 .s2,.ov2722 .s3{display:none}.ov2722 .merged{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2722" role="img" aria-label="Merging two arrays of objects through a map keyed by id">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Index the first array by id in a map</div>
        <div className="s2">Each object in the second array looks up its id and merges in</div>
        <div className="s3">Ids seen only in one array stay in the result as they are</div>
      </div>
      <div className="cols">
        <div className="col"><span className="r">id 1 · a</span><span className="r hit">id 2 · b</span></div>
        <div className="col"><span className="r hit">id 2 · +c</span><span className="r">id 3 · d</span></div>
        <div className="merged">id 2 → a, b, c</div>
      </div>
      <div className="goal">Goal: one object per id, sorted by id</div>
    </div>
  )
}
