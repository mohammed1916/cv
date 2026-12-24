// Overview visual: Two subarrays with a target sum. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1477-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1477-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1477-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1477-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1477-pulse 2.4s ease-in-out infinite}
.p1477-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1477-arrow{font-size:14px;color:var(--primary)}
@keyframes p1477-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1477-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1477-wrap">
  <div className="p1477-row">{[3,5,1,2,4,2,4].map((v,i)=><div key={i} className={'p1477-cell'+(i<=1?' p1477-hi':(i>=4&&i<=6?' p1477-cell-b':''))} style={{background:i>=4&&i<=6?'#fde68a':undefined}}>{v}</div>)}</div>
  <div className="p1477-cap">Two separate windows that each sum to the target; minimise their total length</div>
  <div className="p1477-row"><span className="p1477-cell">target 6</span></div>
</div>
    </>
  )
}
