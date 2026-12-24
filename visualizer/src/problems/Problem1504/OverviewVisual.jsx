// Overview visual: Rectangles of ones. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1504-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1504-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1504-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1504-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1504-pulse 2.4s ease-in-out infinite}
.p1504-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1504-arrow{font-size:14px;color:var(--primary)}
@keyframes p1504-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1504-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1504-wrap">
  <div className="p1504-grid" style={{display:'grid',gridTemplateColumns:'repeat(4,22px)',gap:3}}>
    {[1,1,0,1,1,1,0,1,1,1,1,0,0,1,1,1].map((v,i)=><div key={i} className="p1504-cell" style={{padding:0,height:22,background:v?'var(--primary)':'var(--surface2)',opacity:v?0.7:0.4,animation:v&&i%5===0?'p1504-pulse 2.6s infinite':'none'}}/>)}
  </div>
  <div className="p1504-cap">Count every all-ones rectangle, not just the largest</div>
</div>
    </>
  )
}
