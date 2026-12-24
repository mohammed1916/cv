// Overview visual: Stone split score. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1563-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1563-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1563-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1563-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1563-pulse 2.4s ease-in-out infinite}
.p1563-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1563-arrow{font-size:14px;color:var(--primary)}
@keyframes p1563-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1563-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1563-wrap">
  <div className="p1563-row">{[6,2,3,4,5].map((v,i)=><div key={i} className="p1563-cell">{v}</div>)}</div>
  <div className="p1563-cap">Split the row; the smaller half scores, then the chosen side keeps going</div>
</div>
    </>
  )
}
