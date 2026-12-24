// Overview visual: Balloons with the same colour. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1578-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1578-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1578-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1578-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1578-pulse 2.4s ease-in-out infinite}
.p1578-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1578-arrow{font-size:14px;color:var(--primary)}
@keyframes p1578-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1578-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1578-wrap">
  <div className="p1578-row">{['r','r','b','b','b'].map((c,i)=><div key={i} className="p1578-cell" style={{background:c==='r'?'#fecaca':'#bfdbfe',animation:'p1578-pulse 2.4s '+(i*0.2)+'s infinite'}}>{i+1}</div>)}</div>
  <div className="p1578-cap">Pop the cheapest balloon in each run of equal colours so no neighbours match</div>
</div>
    </>
  )
}
