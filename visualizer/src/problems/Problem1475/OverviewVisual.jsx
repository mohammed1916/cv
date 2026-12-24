// Overview visual: Discount from the next lower price. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1475-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1475-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1475-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1475-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1475-pulse 2.4s ease-in-out infinite}
.p1475-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1475-arrow{font-size:14px;color:var(--primary)}
@keyframes p1475-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1475-wrap *{animation:none!important}}
@keyframes p1475-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1475-wrap">
  <div className="p1475-row">{[8,4,6,2].map((v,i)=><div key={i} className="p1475-cell">{v}</div>)}</div>
  <div className="p1475-row"><span className="p1475-arrow" style={{animation:'p1475-nudge 2s infinite'}}>look right for the first price &le; this one</span></div>
  <div className="p1475-row">{[4,2,4,2].map((v,i)=><div key={i} className="p1475-cell p1475-hi" style={{animationDelay:(i*0.4)+'s'}}>{v}</div>)}</div>
  <div className="p1475-cap">the discount is subtracted; the bottom row shows the matched discounts</div>
</div>
    </>
  )
}
