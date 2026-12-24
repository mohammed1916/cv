// Overview visual: Interleave two halves. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1470-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1470-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1470-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1470-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1470-pulse 2.4s ease-in-out infinite}
.p1470-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1470-arrow{font-size:14px;color:var(--primary)}
@keyframes p1470-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1470-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1470-wrap">
  <div className="p1470-cap">First half (x) and second half (y)</div>
  <div className="p1470-row">{[10,20,30].map((v,i)=><div key={'x'+i} className="p1470-cell" style={{animation:'p1470-pulse 2s '+(i*0.4)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1470-row">{[40,50,60].map((v,i)=><div key={'y'+i} className="p1470-cell">{v}</div>)}</div>
  <div className="p1470-arrow">down</div>
  <div className="p1470-row">{[10,40,20,50,30,60].map((v,i)=><div key={'o'+i} className="p1470-cell p1470-hi" style={{animationDelay:(i*0.5)+'s'}}>{v}</div>)}</div>
  <div className="p1470-cap">take one from x, then one from y, in turn</div>
</div>
    </>
  )
}
