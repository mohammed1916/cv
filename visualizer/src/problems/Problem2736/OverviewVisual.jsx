const css = `
.ov2736{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2736 .goal{color:var(--text-dim);font-size:12px}
.ov2736 .stack{display:grid;justify-items:center}
.ov2736 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2736 .pts{position:relative;width:240px;height:150px;border-left:1px solid var(--border);border-bottom:1px solid var(--border)}
.ov2736 .p{position:absolute;width:9px;height:9px;border-radius:50%;background:var(--text-dim);transform:translate(-50%,50%)}
.ov2736 .best{background:var(--primary);width:13px;height:13px;animation:ov2736-best 9s infinite}
.ov2736 .box{position:absolute;left:40%;bottom:30%;width:50%;height:50%;border:1px dashed var(--primary);opacity:.6}
.ov2736 .s1{animation:ov2736-s1 9s infinite}
.ov2736 .s2{animation:ov2736-s2 9s infinite}
.ov2736 .s3{animation:ov2736-s3 9s infinite}
@keyframes ov2736-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2736-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2736-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2736-best{0%,30%{opacity:.4}40%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2736 *{animation:none!important}.ov2736 .s2,.ov2736 .s3{display:none}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2736" role="img" aria-label="Points in a quadrant of the plane, with the best sum found for each query corner">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Each index is a point (nums1[i], nums2[i])</div>
        <div className="s2">A query asks for points at or above its corner (x, y)</div>
        <div className="s3">Keep the largest sum of those points for each query</div>
      </div>
      <div className="pts"><span className="box" /><span className="p" style={{left: '20%', bottom: '70%'}} /><span className="p" style={{left: '70%', bottom: '60%'}} /><span className="p best" style={{left: '60%', bottom: '45%'}} /><span className="p" style={{left: '30%', bottom: '20%'}} /></div>
      <div className="goal">Goal: the best point sum in each query's upper-right region</div>
    </div>
  )
}
