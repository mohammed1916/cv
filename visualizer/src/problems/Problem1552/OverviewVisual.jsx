// Overview visual: Spread the balls apart. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1552-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1552-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1552-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1552-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1552-pulse 2.4s ease-in-out infinite}
.p1552-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1552-arrow{font-size:14px;color:var(--primary)}
@keyframes p1552-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1552-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1552-wrap">
  <div className="p1552-row">{[1,2,3,4,5,6].map(i=><div key={i} className="p1552-cell" style={{animation:(i===1||i===4||i===6)?'p1552-pulse 2s infinite':'none'}}>{(i===1||i===4||i===6)?'o':'.'}</div>)}</div>
  <div className="p1552-cap">Pick m baskets so the closest two chosen baskets are as far apart as possible</div>
</div>
    </>
  )
}
