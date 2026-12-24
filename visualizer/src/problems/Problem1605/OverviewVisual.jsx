// Overview visual: Grid from row and column sums. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1605-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1605-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1605-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1605-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1605-pulse 2.4s ease-in-out infinite}
.p1605-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1605-arrow{font-size:14px;color:var(--primary)}
@keyframes p1605-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1605-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1605-wrap">
  <div className="p1605-grid" style={{display:'grid',gridTemplateColumns:'repeat(3,28px)',gap:3}}>
    {[1,2,0,2,1,0,0,0,0].map((v,i)=><div key={i} className="p1605-cell" style={{padding:'4px 0',animation:'p1605-pulse 2.4s '+(i*0.1)+'s infinite'}}>{v}</div>)}
  </div>
  <div className="p1605-cap">Fill non-negative cells so each row and column hits its given total</div>
</div>
    </>
  )
}
