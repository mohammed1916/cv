// Overview visual: Keep three recent orders. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1532-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1532-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1532-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1532-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1532-pulse 2.4s ease-in-out infinite}
.p1532-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1532-arrow{font-size:14px;color:var(--primary)}
@keyframes p1532-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1532-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1532-wrap">
  <div className="p1532-row">{[1,2,3,4].map(i=><div key={i} className={'p1532-cell'+(i>1?' p1532-hi':'')} style={{opacity:i===1?0.3:1}}>order {i}</div>)}</div>
  <div className="p1532-cap">For each customer, keep only the three most recent orders</div>
</div>
    </>
  )
}
