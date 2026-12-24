// Overview visual: Paint houses into groups. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1473-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1473-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1473-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1473-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1473-pulse 2.4s ease-in-out infinite}
.p1473-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1473-arrow{font-size:14px;color:var(--primary)}
@keyframes p1473-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1473-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1473-wrap">
  <div className="p1473-row">{['A','A','B','B','B'].map((c,i)=><div key={i} className="p1473-cell" style={{background:c==='A'?'#fde68a':'#bfdbfe',animation:'p1473-pulse 2.5s '+(i*0.3)+'s infinite'}}>H{i+1}</div>)}</div>
  <div className="p1473-cap">Count runs of one colour; each run is one neighbourhood</div>
  <div className="p1473-row"><span className="p1473-cell">2 groups</span><span className="p1473-cell">target</span></div>
</div>
    </>
  )
}
