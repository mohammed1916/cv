// Overview visual: Browser history stack. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1472-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1472-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1472-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1472-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1472-pulse 2.4s ease-in-out infinite}
.p1472-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1472-arrow{font-size:14px;color:var(--primary)}
@keyframes p1472-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1472-wrap *{animation:none!important}}
@keyframes p1472-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(-6px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1472-wrap">
  <div className="p1472-row">{['home','A','B'].map((p,i)=><div key={p} className="p1472-cell" style={{animation:'p1472-pulse 3s '+(i*0.6)+'s infinite'}}>{p}</div>)}</div>
  <div className="p1472-row"><span className="p1472-arrow" style={{animation:'p1472-nudge 3s infinite'}}>&larr; back</span><span className="p1472-arrow">forward &rarr;</span></div>
  <div className="p1472-cap">visit pushes a page; back and forward move the current page along</div>
</div>
    </>
  )
}
