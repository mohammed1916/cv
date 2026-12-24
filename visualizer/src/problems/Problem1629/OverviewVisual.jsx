// Overview visual: Longest held key. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1629-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1629-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1629-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1629-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1629-pulse 2.4s ease-in-out infinite}
.p1629-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1629-arrow{font-size:14px;color:var(--primary)}
@keyframes p1629-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1629-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1629-wrap">
  <div className="p1629-row">{[['a',5],['b',9],['c',9]].map(([k,t],i)=><div key={k} className={'p1629-cell'+(i>0?' p1629-hi':'')}>{k}: {t}</div>)}</div>
  <div className="p1629-cap">Hold duration is the difference between release and press; ties go to the larger key</div>
</div>
    </>
  )
}
