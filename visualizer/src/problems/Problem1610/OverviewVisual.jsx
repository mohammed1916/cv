// Overview visual: Visible points in a viewing angle. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1610-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1610-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1610-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1610-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1610-pulse 2.4s ease-in-out infinite}
.p1610-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1610-arrow{font-size:14px;color:var(--primary)}
@keyframes p1610-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1610-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1610-wrap">
  <div className="p1610-grid" style={{position:'relative',width:150,height:100,border:'1px solid var(--border)',borderRadius:6}}>
    <span style={{position:'absolute',left:14,top:80,width:8,height:8,borderRadius:8,background:'var(--primary)'}}/>
    {[[100,20],[110,60],[40,40]].map(([x,y],i)=><span key={i} style={{position:'absolute',left:x,top:y,width:7,height:7,borderRadius:7,background:'var(--text-dim)'}}/>)}
    <span style={{position:'absolute',left:14,top:20,width:0,height:0,borderLeft:'70px solid transparent',borderRight:'70px solid transparent',borderBottom:'0',opacity:0}}/>
  </div>
  <div className="p1610-cap">Count points that fall inside the viewing wedge from the viewer's spot</div>
</div>
    </>
  )
}
