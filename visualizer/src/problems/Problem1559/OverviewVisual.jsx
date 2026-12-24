// Overview visual: Cycle of same letters. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1559-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1559-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1559-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1559-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1559-pulse 2.4s ease-in-out infinite}
.p1559-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1559-arrow{font-size:14px;color:var(--primary)}
@keyframes p1559-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1559-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1559-wrap">
  <div className="p1559-grid" style={{display:'grid',gridTemplateColumns:'repeat(3,28px)',gap:3}}>
    {['a','a','a','a','b','a','a','a','a'].map((c,i)=><div key={i} className="p1559-cell" style={{padding:'4px 0',animation:[0,1,2,5,8,7,6,3].includes(i)?'p1559-pulse 2.8s '+(i*0.15)+'s infinite':'none'}}>{c}</div>)}
  </div>
  <div className="p1559-cap">A loop of same-letter cells, without stepping back, marks a cycle</div>
</div>
    </>
  )
}
