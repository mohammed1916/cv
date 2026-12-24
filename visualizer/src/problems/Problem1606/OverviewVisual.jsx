// Overview visual: Busiest servers for requests. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1606-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1606-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1606-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1606-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1606-pulse 2.4s ease-in-out infinite}
.p1606-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1606-arrow{font-size:14px;color:var(--primary)}
@keyframes p1606-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1606-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1606-wrap">
  <div className="p1606-row">{[1,2,3].map(i=><div key={i} className={'p1606-cell'+(i===2?' p1606-hi':'')}>server {i}: {i===2?'3':'1'}</div>)}</div>
  <div className="p1606-cap">Each request goes to the next free server in turn; count the busiest ones</div>
</div>
    </>
  )
}
