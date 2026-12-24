// Overview visual: Cheapest links for all points. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1584-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1584-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1584-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1584-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1584-pulse 2.4s ease-in-out infinite}
.p1584-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1584-arrow{font-size:14px;color:var(--primary)}
@keyframes p1584-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1584-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1584-wrap">
  <div className="p1584-row">{[[0,0],[2,2],[3,10]].map((p,i)=><div key={i} className="p1584-cell" style={{animation:'p1584-pulse 2.4s '+(i*0.4)+'s infinite'}}>({p[0]},{p[1]})</div>)}</div>
  <div className="p1584-cap">Link all points with the smallest total Manhattan distance</div>
</div>
    </>
  )
}
