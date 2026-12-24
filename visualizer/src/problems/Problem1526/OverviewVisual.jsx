// Overview visual: Build a target with ranges. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1526-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1526-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1526-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1526-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1526-pulse 2.4s ease-in-out infinite}
.p1526-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1526-arrow{font-size:14px;color:var(--primary)}
@keyframes p1526-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1526-wrap *{animation:none!important}}
@keyframes p1526-grow{0%,100%{transform:scaleY(.7)}50%{transform:scaleY(1)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1526-wrap">
  <div className="p1526-row" style={{alignItems:'flex-end',height:60}}>{[1,3,2,2,1].map((v,i)=><div key={i} style={{width:24,height:v*14,background:'var(--primary)',borderRadius:3,opacity:0.7,animation:'p1526-grow 2.4s '+(i*0.2)+'s infinite'}}/>)}</div>
  <div className="p1526-cap">Each step adds one to a whole range; count the fewest steps to reach the target bars</div>
</div>
    </>
  )
}
