// Overview visual: Orders counted by weekday. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1479-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1479-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1479-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1479-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1479-pulse 2.4s ease-in-out infinite}
.p1479-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1479-arrow{font-size:14px;color:var(--primary)}
@keyframes p1479-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1479-wrap *{animation:none!important}}
@keyframes p1479-grow{0%,100%{transform:scaleY(.6)}50%{transform:scaleY(1)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1479-wrap">
  <div className="p1479-row">{['Mon','Tue','Wed'].map(d=><div key={d} className="p1479-cell" style={{minWidth:60}}>{d}</div>)}</div>
  <div className="p1479-row">{[0,1,2].map(i=><div key={i} className="p1479-cell" style={{minWidth:60,height:50,display:'flex',alignItems:'flex-end',justifyContent:'center'}}><div style={{width:18,height:24+i*8,background:'var(--primary)',borderRadius:3,animation:'p1479-grow 2.5s '+(i*0.3)+'s infinite'}}/></div>)}</div>
  <div className="p1479-cap">Each order drops into its weekday column for its product category</div>
</div>
    </>
  )
}
