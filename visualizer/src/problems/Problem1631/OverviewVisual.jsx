// Overview visual: Smallest climb route. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1631-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1631-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1631-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1631-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1631-pulse 2.4s ease-in-out infinite}
.p1631-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1631-arrow{font-size:14px;color:var(--primary)}
@keyframes p1631-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1631-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1631-wrap">
  <div className="p1631-grid" style={{display:'grid',gridTemplateColumns:'repeat(3,28px)',gap:3}}>
    {[1,3,2,2,4,1,5,2,4].map((v,i)=><div key={i} className="p1631-cell" style={{padding:'4px 0',animation:[0,3,4,5,8].includes(i)?'p1631-pulse 2.4s '+(i*0.2)+'s infinite':'none'}}>{v}</div>)}
  </div>
  <div className="p1631-cap">Find a route whose biggest height step is as small as possible</div>
</div>
    </>
  )
}
