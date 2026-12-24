// Overview visual: Remove one block to sort. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1574-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1574-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1574-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1574-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1574-pulse 2.4s ease-in-out infinite}
.p1574-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1574-arrow{font-size:14px;color:var(--primary)}
@keyframes p1574-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1574-wrap *{animation:none!important}}
@keyframes p1574-fade{0%,100%{opacity:1}50%{opacity:.2}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1574-wrap">
  <div className="p1574-row">{[1,3,2,4,0].map((v,i)=><div key={i} className="p1574-cell" style={{animation:i===1||i===2?'p1574-fade 2.4s infinite':'none'}}>{v}</div>)}</div>
  <div className="p1574-cap">Remove one contiguous block so what remains is in order; the block should be as short as possible</div>
</div>
    </>
  )
}
