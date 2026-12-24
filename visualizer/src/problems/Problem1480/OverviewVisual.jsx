// Overview visual: Running total. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1480-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1480-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1480-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1480-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1480-pulse 2.4s ease-in-out infinite}
.p1480-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1480-arrow{font-size:14px;color:var(--primary)}
@keyframes p1480-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1480-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1480-wrap">
  <div className="p1480-row">{[1,2,3,4].map((v,i)=><div key={i} className="p1480-cell" style={{animation:'p1480-pulse 2.4s '+(i*0.5)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1480-arrow">&darr; add up as you go</div>
  <div className="p1480-row">{[1,3,6,10].map((v,i)=><div key={i} className="p1480-cell p1480-hi" style={{animationDelay:(i*0.5)+'s'}}>{v}</div>)}</div>
</div>
    </>
  )
}
