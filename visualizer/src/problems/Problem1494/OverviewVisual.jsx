// Overview visual: Semesters with a cap. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1494-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1494-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1494-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1494-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1494-pulse 2.4s ease-in-out infinite}
.p1494-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1494-arrow{font-size:14px;color:var(--primary)}
@keyframes p1494-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1494-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1494-wrap">
  <div className="p1494-row">{[0,1,2].map(s=><div key={s} className="p1494-cell" style={{minWidth:70,height:60,display:'flex',flexDirection:'column',justifyContent:'flex-end',gap:3}}>{[0,1].map(j=><div key={j} style={{height:14,borderRadius:3,background:'var(--primary)',animation:'p1494-pulse 2.4s '+(s*0.4+j*0.2)+'s infinite'}}/>)}</div>)}</div>
  <div className="p1494-cap">Each semester takes at most k courses whose prerequisites are done</div>
</div>
    </>
  )
}
