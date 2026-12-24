// Overview visual: Make names unique. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1487-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1487-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1487-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1487-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1487-pulse 2.4s ease-in-out infinite}
.p1487-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1487-arrow{font-size:14px;color:var(--primary)}
@keyframes p1487-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1487-wrap *{animation:none!important}}
@keyframes p1487-slide{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1487-wrap">
  <div className="p1487-row">{['doc','doc','doc'].map((n,i)=><div key={i} className="p1487-cell" style={{animation:'p1487-slide 3s '+(i*0.6)+'s infinite'}}>{i===0?'doc':'doc('+i+')'}</div>)}</div>
  <div className="p1487-cap">Repeats get the smallest free suffix: (1), (2) and so on</div>
</div>
    </>
  )
}
