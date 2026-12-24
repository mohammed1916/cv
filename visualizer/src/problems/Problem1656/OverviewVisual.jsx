// Overview visual: Release chunks in order. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1656-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1656-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1656-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1656-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1656-pulse 2.4s ease-in-out infinite}
.p1656-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1656-arrow{font-size:14px;color:var(--primary)}
@keyframes p1656-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1656-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1656-wrap">
  <div className="p1656-row">{[1,2,3].map(i=><div key={i} className={'p1656-cell'+(i<3?' p1656-hi':'')} style={{animation:'p1656-pulse 2.4s '+(i*0.4)+'s infinite'}}>{i}</div>)}</div>
  <div className="p1656-cap">When a contiguous run from the next id is complete, release it</div>
</div>
    </>
  )
}
