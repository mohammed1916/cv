// Overview visual: Good triplets with three gaps. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1534-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1534-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1534-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1534-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1534-pulse 2.4s ease-in-out infinite}
.p1534-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1534-arrow{font-size:14px;color:var(--primary)}
@keyframes p1534-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1534-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1534-wrap">
  <div className="p1534-row">{[3,0,1].map((v,i)=><div key={i} className="p1534-cell p1534-hi" style={{animation:'p1534-pulse 2.4s '+(i*0.4)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1534-cap">Each pair of chosen values must stay within its own gap limit</div>
</div>
    </>
  )
}
