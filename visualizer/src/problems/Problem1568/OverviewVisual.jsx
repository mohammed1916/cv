// Overview visual: Disconnect the land. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1568-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1568-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1568-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1568-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1568-pulse 2.4s ease-in-out infinite}
.p1568-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1568-arrow{font-size:14px;color:var(--primary)}
@keyframes p1568-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1568-wrap *{animation:none!important}}
@keyframes p1568-fade{0%,100%{opacity:.8}50%{opacity:.1}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1568-wrap">
  <div className="p1568-grid" style={{display:'grid',gridTemplateColumns:'repeat(3,26px)',gap:3}}>
    {[1,0,1,0,1,0,1,1,1].map((v,i)=><div key={i} className="p1568-cell" style={{padding:0,height:26,background:v?'var(--primary)':'var(--surface2)',opacity:v?0.7:0.4,animation:v&&i===4?'p1568-fade 2s infinite':'none'}}/>)}
  </div>
  <div className="p1568-cap">Turn land cells to water; find the fewest days that split the island in two</div>
</div>
    </>
  )
}
