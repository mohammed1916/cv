// Overview visual: Best pair score on a line. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1499-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1499-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1499-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1499-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1499-pulse 2.4s ease-in-out infinite}
.p1499-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1499-arrow{font-size:14px;color:var(--primary)}
@keyframes p1499-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1499-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1499-wrap">
  <div className="p1499-row" style={{alignItems:'flex-end'}}>{[[1,3],[2,5],[4,2],[6,4]].map(([x,y],i)=><div key={i} style={{textAlign:'center'}}><div className={'p1499-cell'+(i===1||i===3?' p1499-hi':'')} style={{minWidth:36}}>y{y}</div><div className="p1499-cap">x{x}</div></div>)}</div>
  <div className="p1499-cap">Score = y_i + y_j + distance; score each pair by heights plus distance</div>
</div>
    </>
  )
}
