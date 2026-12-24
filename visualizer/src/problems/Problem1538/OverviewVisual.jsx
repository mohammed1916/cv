// Overview visual: Majority from queries. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1538-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1538-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1538-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1538-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1538-pulse 2.4s ease-in-out infinite}
.p1538-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1538-arrow{font-size:14px;color:var(--primary)}
@keyframes p1538-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1538-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1538-wrap">
  <div className="p1538-row">{[0,1,1,0,1].map((v,i)=><div key={i} className="p1538-cell" style={{opacity:0.5}}>?</div>)}</div>
  <div className="p1538-cap">Each query reveals one fact; find the value that appears most without checking every item</div>
</div>
    </>
  )
}
