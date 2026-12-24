// Overview visual: The k-th divisor. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1492-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1492-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1492-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1492-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1492-pulse 2.4s ease-in-out infinite}
.p1492-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1492-arrow{font-size:14px;color:var(--primary)}
@keyframes p1492-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1492-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1492-wrap">
  <div className="p1492-row">{[1,2,3,4,6,12].map((v,i)=><div key={i} className="p1492-cell" style={{animation:'p1492-pulse 2.4s '+(i*0.4)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1492-cap">Divisors of n counted from smallest up: the k-th one is the answer</div>
  <div className="p1492-row"><span className="p1492-cell p1492-hi">k = 4 gives 4</span></div>
</div>
    </>
  )
}
