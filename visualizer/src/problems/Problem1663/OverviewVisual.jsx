// Overview visual: Smallest string with letter sum. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1663-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1663-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1663-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1663-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1663-pulse 2.4s ease-in-out infinite}
.p1663-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1663-arrow{font-size:14px;color:var(--primary)}
@keyframes p1663-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1663-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1663-wrap">
  <div className="p1663-row">{['a','a','y'].map((c,i)=><div key={i} className={'p1663-cell'+(i===2?' p1663-hi':'')}>{c}</div>)}</div>
  <div className="p1663-cap">Letter values add up to the target; build the smallest string of that length</div>
</div>
    </>
  )
}
