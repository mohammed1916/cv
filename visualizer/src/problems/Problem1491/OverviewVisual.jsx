// Overview visual: Average without extremes. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1491-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1491-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1491-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1491-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1491-pulse 2.4s ease-in-out infinite}
.p1491-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1491-arrow{font-size:14px;color:var(--primary)}
@keyframes p1491-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1491-wrap *{animation:none!important}}
@keyframes p1491-fade{0%,100%{opacity:.8}50%{opacity:.15}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1491-wrap">
  <div className="p1491-row" style={{alignItems:'flex-end'}}>{[4,6,7,8,12].map((v,i)=><div key={i} style={{width:26,height:v*4,background:i===0||i===4?'#fecaca':'var(--primary)',borderRadius:4,opacity:i===0||i===4?0.5:1,animation:i===0||i===4?'p1491-fade 2.6s infinite':'none'}}/>)}</div>
  <div className="p1491-cap">Drop the lowest and highest bars, then average the rest</div>
</div>
    </>
  )
}
