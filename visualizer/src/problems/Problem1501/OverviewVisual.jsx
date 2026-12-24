// Overview visual: Countries above average call length. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1501-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1501-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1501-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1501-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1501-pulse 2.4s ease-in-out infinite}
.p1501-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1501-arrow{font-size:14px;color:var(--primary)}
@keyframes p1501-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1501-wrap *{animation:none!important}}
@keyframes p1501-grow{0%,100%{transform:scaleY(.8)}50%{transform:scaleY(1)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1501-wrap">
  <div className="p1501-row" style={{alignItems:'flex-end',height:70}}>{[30,55,40,70].map((v,i)=><div key={i} style={{width:28,height:v,background:v>48?'var(--primary)':'var(--surface2)',border:'1px solid var(--border)',borderRadius:4,animation:'p1501-grow 2.6s '+(i*0.2)+'s infinite'}}/>)}</div>
  <div className="p1501-cap">Compare each country average with the overall average line</div>
</div>
    </>
  )
}
