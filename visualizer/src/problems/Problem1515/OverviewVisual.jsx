// Overview visual: Balance point of fixed points. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1515-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1515-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1515-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1515-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1515-pulse 2.4s ease-in-out infinite}
.p1515-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1515-arrow{font-size:14px;color:var(--primary)}
@keyframes p1515-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1515-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1515-wrap">
  <div className="p1515-grid" style={{position:'relative',width:150,height:110,border:'1px solid var(--border)',borderRadius:6}}>
    {[[20,20],[120,30],[60,90],[130,95]].map(([x,y],i)=><span key={i} style={{position:'absolute',left:x,top:y,width:8,height:8,borderRadius:8,background:'var(--text-dim)'}}/>)}
    <span style={{position:'absolute',left:72,top:58,width:12,height:12,borderRadius:12,background:'var(--primary)',animation:'p1515-pulse 2s infinite'}}/>
  </div>
  <div className="p1515-cap">Slide the point to where the total distance to all points is smallest</div>
</div>
    </>
  )
}
