// Overview visual: Remove one for equal sums. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1664-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1664-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1664-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1664-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1664-pulse 2.4s ease-in-out infinite}
.p1664-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1664-arrow{font-size:14px;color:var(--primary)}
@keyframes p1664-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1664-wrap *{animation:none!important}}
@keyframes p1664-fade{0%,100%{opacity:1}50%{opacity:.25}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1664-wrap">
  <div className="p1664-row">{[2,1,6,4].map((v,i)=><div key={i} className={'p1664-cell'+(i===1?' p1664-hi':'')} style={{animation:i===1?'p1664-fade 2.4s infinite':'none'}}>{v}</div>)}</div>
  <div className="p1664-cap">Remove one value; the odd-position sum must match the even-position sum</div>
</div>
    </>
  )
}
