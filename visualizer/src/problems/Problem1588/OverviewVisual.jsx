// Overview visual: Odd-length subarray sums. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1588-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1588-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1588-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1588-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1588-pulse 2.4s ease-in-out infinite}
.p1588-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1588-arrow{font-size:14px;color:var(--primary)}
@keyframes p1588-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1588-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1588-wrap">
  <div className="p1588-row">{[1,4,2,5,3].map((v,i)=><div key={i} className={'p1588-cell'+(i%2===0?' p1588-hi':'')}>{v}</div>)}</div>
  <div className="p1588-cap">Add the sums of every subarray with an odd number of values</div>
</div>
    </>
  )
}
