// Overview visual: Busiest sectors on a circle. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1560-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1560-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1560-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1560-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1560-pulse 2.4s ease-in-out infinite}
.p1560-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1560-arrow{font-size:14px;color:var(--primary)}
@keyframes p1560-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1560-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1560-wrap">
  <div className="p1560-row">{[1,2,3,4].map(i=><div key={i} className={'p1560-cell'+(i===1||i===4?' p1560-hi':'')}>S{i}</div>)}</div>
  <div className="p1560-cap">The run goes around the track; the sectors it passes most often are the answer</div>
</div>
    </>
  )
}
