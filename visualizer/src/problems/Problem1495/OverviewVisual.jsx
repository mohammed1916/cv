// Overview visual: Filter a streaming list. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1495-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1495-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1495-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1495-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1495-pulse 2.4s ease-in-out infinite}
.p1495-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1495-arrow{font-size:14px;color:var(--primary)}
@keyframes p1495-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1495-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1495-wrap">
  <div className="p1495-row">{['Kids','June','Movie'].map((t,i)=><div key={t} className="p1495-cell p1495-hi" style={{animation:'p1495-pulse 2.6s '+(i*0.4)+'s infinite'}}>{t}</div>)}</div>
  <div className="p1495-cap">Keep only rows that match all three conditions</div>
</div>
    </>
  )
}
