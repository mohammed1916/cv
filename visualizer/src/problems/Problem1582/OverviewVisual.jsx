// Overview visual: Lone ones in a grid. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1582-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1582-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1582-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1582-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1582-pulse 2.4s ease-in-out infinite}
.p1582-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1582-arrow{font-size:14px;color:var(--primary)}
@keyframes p1582-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1582-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1582-wrap">
  <div className="p1582-grid" style={{display:'grid',gridTemplateColumns:'repeat(3,26px)',gap:3}}>
    {[1,0,0,0,1,0,0,0,1].map((v,i)=><div key={i} className="p1582-cell" style={{padding:'4px 0',background:v?'var(--primary)':'var(--surface2)',animation:v?'p1582-pulse 2.4s '+(i*0.2)+'s infinite':'none'}}>{v}</div>)}
  </div>
  <div className="p1582-cap">A special cell is a one with no other one in its row or column</div>
</div>
    </>
  )
}
