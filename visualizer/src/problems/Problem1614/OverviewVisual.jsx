// Overview visual: Deepest nesting. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1614-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1614-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1614-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1614-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1614-pulse 2.4s ease-in-out infinite}
.p1614-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1614-arrow{font-size:14px;color:var(--primary)}
@keyframes p1614-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1614-wrap *{animation:none!important}}
@keyframes p1614-slide{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1614-wrap">
  <div className="p1614-row">{['(','(',')',')'].map((c,i)=><div key={i} className="p1614-cell" style={{animation:'p1614-slide 2s '+(i*0.2)+'s infinite'}}>{c}</div>)}</div>
  <div className="p1614-cap">Track the open-bracket count; its maximum is the depth</div>
</div>
    </>
  )
}
