// Overview visual: Matrix diagonal sum. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1572-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1572-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1572-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1572-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1572-pulse 2.4s ease-in-out infinite}
.p1572-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1572-arrow{font-size:14px;color:var(--primary)}
@keyframes p1572-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1572-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1572-wrap">
  <div className="p1572-grid" style={{display:'grid',gridTemplateColumns:'repeat(3,30px)',gap:3}}>
    {[1,0,2,0,3,0,4,0,5].map((v,i)=>{const r=Math.floor(i/3),c=i%3;const d=r===c||r+c===2;return <div key={i} className="p1572-cell" style={{padding:'4px 0',background:d?'color-mix(in srgb,var(--primary) 25%,transparent)':undefined,animation:d?'p1572-pulse 2.4s '+(i*0.1)+'s infinite':'none'}}>{v}</div>})}
  </div>
  <div className="p1572-cap">Add both diagonals; the centre cell is counted only once</div>
</div>
    </>
  )
}
