// Overview visual: Sort with allowed swaps. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1585-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1585-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1585-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1585-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1585-pulse 2.4s ease-in-out infinite}
.p1585-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1585-arrow{font-size:14px;color:var(--primary)}
@keyframes p1585-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1585-wrap *{animation:none!important}}
@keyframes p1585-slide{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1585-wrap">
  <div className="p1585-row">{[3,2,1].map((v,i)=><div key={i} className="p1585-cell" style={{animation:'p1585-slide 2.4s '+(i*0.2)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1585-cap">Swap neighbouring digits only when they are out of order; can one string reach the other?</div>
</div>
    </>
  )
}
