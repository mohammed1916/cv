// Overview visual: Find the one big integer. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1533-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1533-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1533-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1533-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1533-pulse 2.4s ease-in-out infinite}
.p1533-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1533-arrow{font-size:14px;color:var(--primary)}
@keyframes p1533-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1533-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1533-wrap">
  <div className="p1533-row">{[2,2,2,9].map((v,i)=><div key={i} className={'p1533-cell'+(i===3?' p1533-hi':'')}>{i===3?'?':v}</div>)}</div>
  <div className="p1533-cap">A compare tool tells which side is bigger; use few comparisons to find the odd one</div>
</div>
    </>
  )
}
