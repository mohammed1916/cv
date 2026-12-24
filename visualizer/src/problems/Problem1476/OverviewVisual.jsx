// Overview visual: Paint a rectangle, read a cell. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1476-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1476-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1476-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1476-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1476-pulse 2.4s ease-in-out infinite}
.p1476-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1476-arrow{font-size:14px;color:var(--primary)}
@keyframes p1476-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1476-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1476-wrap">
  <div className="p1476-grid" style={{display:'grid',gridTemplateColumns:'repeat(5,22px)',gap:3}}>
    {Array.from({length:15}).map((_,i)=>{const r=Math.floor(i/5),c=i%5;const inR=r>=1&&r<=2&&c>=1&&c<=3;return <div key={i} className="p1476-cell" style={{padding:0,height:22,background:inR?'var(--primary)':'var(--surface2)',opacity:inR?0.85:1,animation:inR?'p1476-pulse 2.6s '+(c*0.2)+'s infinite':'none'}}/>})}
  </div>
  <div className="p1476-cap">A rectangle update adds a value to every cell inside it; a read returns one cell</div>
</div>
    </>
  )
}
