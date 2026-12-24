// Overview visual: Odd numbers in a range. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1523-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1523-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1523-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1523-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1523-pulse 2.4s ease-in-out infinite}
.p1523-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1523-arrow{font-size:14px;color:var(--primary)}
@keyframes p1523-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1523-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1523-wrap">
  <div className="p1523-row">{[3,4,5,6,7,8,9].map((v,i)=><div key={i} className={'p1523-cell'+(v%2?' p1523-hi':'')}>{v}</div>)}</div>
  <div className="p1523-cap">Count the odd values from low to high, both ends included</div>
</div>
    </>
  )
}
