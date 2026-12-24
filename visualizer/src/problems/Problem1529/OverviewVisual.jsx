// Overview visual: Flip a suffix. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1529-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1529-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1529-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1529-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1529-pulse 2.4s ease-in-out infinite}
.p1529-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1529-arrow{font-size:14px;color:var(--primary)}
@keyframes p1529-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1529-wrap *{animation:none!important}}
@keyframes p1529-flip{0%,100%{opacity:1}50%{opacity:.4}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1529-wrap">
  <div className="p1529-row">{[0,1,0,1,1].map((v,i)=><div key={i} className="p1529-cell" style={{animation:i>=2?'p1529-flip 2.6s '+(i*0.2)+'s infinite':'none'}}>{v}</div>)}</div>
  <div className="p1529-cap">Flip from the first wrong bulb to the end, and repeat until all are on</div>
</div>
    </>
  )
}
