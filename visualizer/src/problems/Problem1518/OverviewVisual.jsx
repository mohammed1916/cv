// Overview visual: Drink and exchange bottles. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1518-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1518-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1518-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1518-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1518-pulse 2.4s ease-in-out infinite}
.p1518-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1518-arrow{font-size:14px;color:var(--primary)}
@keyframes p1518-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1518-wrap *{animation:none!important}}
@keyframes p1518-fade{0%,100%{opacity:1}50%{opacity:.3}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1518-wrap">
  <div className="p1518-row">{[1,2,3,4].map(i=><span key={i} style={{fontSize:20,opacity:i>2?0.3:1,animation:'p1518-fade 2.6s '+(i*0.3)+'s infinite'}}>&#129395;</span>)}</div>
  <div className="p1518-cap">Every 3 empty bottles buy one more full bottle; keep going until you cannot</div>
</div>
    </>
  )
}
