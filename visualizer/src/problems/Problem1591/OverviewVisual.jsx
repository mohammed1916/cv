// Overview visual: Can the grid be printed in strokes. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1591-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1591-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1591-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1591-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1591-pulse 2.4s ease-in-out infinite}
.p1591-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1591-arrow{font-size:14px;color:var(--primary)}
@keyframes p1591-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1591-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1591-wrap">
  <div className="p1591-grid" style={{display:'grid',gridTemplateColumns:'repeat(3,26px)',gap:3}}>
    {[1,1,2,1,2,2].map((v,i)=><div key={i} className="p1591-cell" style={{padding:0,height:24,background:v===1?'var(--primary)':'#fde68a',opacity:0.7,animation:'p1591-pulse 2.6s '+(i*0.2)+'s infinite'}}/>)}
  </div>
  <div className="p1591-cap">Each colour is painted as one rectangle; check if an order of rectangles fits</div>
</div>
    </>
  )
}
