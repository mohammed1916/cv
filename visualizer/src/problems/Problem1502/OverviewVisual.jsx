// Overview visual: Equal gaps after sorting. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1502-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1502-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1502-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1502-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1502-pulse 2.4s ease-in-out infinite}
.p1502-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1502-arrow{font-size:14px;color:var(--primary)}
@keyframes p1502-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1502-wrap *{animation:none!important}}
@keyframes p1502-slide{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1502-wrap">
  <div className="p1502-row">{[5,1,3].map((v,i)=><div key={i} className="p1502-cell" style={{animation:'p1502-slide 2s '+(i*0.3)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1502-arrow">sort, then compare gaps</div>
  <div className="p1502-row">{[1,3,5].map((v,i)=><div key={i} className="p1502-cell p1502-hi">{v}</div>)}</div>
  <div className="p1502-cap">Equal gaps (2, 2) means an arithmetic progression</div>
</div>
    </>
  )
}
