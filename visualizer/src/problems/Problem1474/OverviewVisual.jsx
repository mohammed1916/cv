// Overview visual: Keep m, delete n. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1474-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1474-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1474-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1474-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1474-pulse 2.4s ease-in-out infinite}
.p1474-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1474-arrow{font-size:14px;color:var(--primary)}
@keyframes p1474-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1474-wrap *{animation:none!important}}
@keyframes p1474-fade{0%,100%{opacity:1}50%{opacity:.2}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1474-wrap">
  <div className="p1474-row">{[1,2,3,4,5,6,7].map((v,i)=><div key={i} className="p1474-cell" style={{animation:(i%4<2?'p1474-pulse':'p1474-fade')+' 3s '+(i*0.2)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1474-cap">keep m nodes, skip the next n nodes, and repeat</div>
  <div className="p1474-row"><span className="p1474-cell p1474-hi">keep</span><span className="p1474-cell">drop</span></div>
</div>
    </>
  )
}
