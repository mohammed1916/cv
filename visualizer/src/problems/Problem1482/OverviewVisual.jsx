// Overview visual: Bloom days for bouquets. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1482-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1482-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1482-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1482-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1482-pulse 2.4s ease-in-out infinite}
.p1482-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1482-arrow{font-size:14px;color:var(--primary)}
@keyframes p1482-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1482-wrap *{animation:none!important}}
@keyframes p1482-bloom{0%,100%{opacity:.35;transform:scale(.8)}50%{opacity:1;transform:scale(1.1)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1482-wrap">
  <div className="p1482-row">{[1,3,2,4,2,5,1].map((d,i)=><div key={i} className="p1482-cell" style={{animation:'p1482-bloom 4s '+(d*0.3)+'s infinite'}}>{'\u{1F33C}'}</div>)}</div>
  <div className="p1482-cap">Wait for the earliest day when m runs of k adjacent blooms exist</div>
</div>
    </>
  )
}
