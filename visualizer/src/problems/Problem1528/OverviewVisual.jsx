// Overview visual: Restore a shuffled string. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1528-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1528-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1528-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1528-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1528-pulse 2.4s ease-in-out infinite}
.p1528-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1528-arrow{font-size:14px;color:var(--primary)}
@keyframes p1528-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1528-wrap *{animation:none!important}}
@keyframes p1528-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(-4px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1528-wrap">
  <div className="p1528-row">{['c','o','d','e'].map((c,i)=><div key={i} className="p1528-cell" style={{animation:'p1528-nudge 2.8s '+(i*0.2)+'s infinite'}}>{c}</div>)}</div>
  <div className="p1528-cap">Each letter moves to the position given by its index</div>
  <div className="p1528-row">{[0,1,2,3].map(i=><div key={i} className="p1528-cell">{i}</div>)}</div>
</div>
    </>
  )
}
