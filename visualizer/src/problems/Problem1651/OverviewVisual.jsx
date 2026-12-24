// Overview visual: Three-month rolling average. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1651-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1651-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1651-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1651-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1651-pulse 2.4s ease-in-out infinite}
.p1651-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1651-arrow{font-size:14px;color:var(--primary)}
@keyframes p1651-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1651-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1651-wrap">
  <div className="p1651-row">{['Jan','Feb','Mar','Apr'].map((m,i)=><div key={m} className={'p1651-cell'+(i<3?' p1651-hi':'')}>{m}</div>)}</div>
  <div className="p1651-cap">Slide a three-month window and average the accepted ride distances in each</div>
</div>
    </>
  )
}
