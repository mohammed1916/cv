// Overview visual: Boxes into a warehouse. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1564-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1564-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1564-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1564-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1564-pulse 2.4s ease-in-out infinite}
.p1564-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1564-arrow{font-size:14px;color:var(--primary)}
@keyframes p1564-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1564-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1564-wrap">
  <div className="p1564-row" style={{alignItems:'flex-end',height:70}}>{[3,2,4,1].map((h,i)=><div key={i} style={{width:26,height:h*14,border:'1px solid var(--border)',background:'var(--surface2)'}}/>)}</div>
  <div className="p1564-cap">Boxes must fit under the room heights; push from both ends for the most boxes</div>
</div>
    </>
  )
}
