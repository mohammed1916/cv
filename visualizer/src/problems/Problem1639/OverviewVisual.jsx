// Overview visual: Build a target from columns. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1639-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1639-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1639-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1639-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1639-pulse 2.4s ease-in-out infinite}
.p1639-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1639-arrow{font-size:14px;color:var(--primary)}
@keyframes p1639-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1639-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1639-wrap">
  <div className="p1639-row">{['a','b','c'].map((c,i)=><div key={i} className="p1639-cell" style={{animation:'p1639-pulse 2.4s '+(i*0.4)+'s infinite'}}>{c}</div>)}</div>
  <div className="p1639-cap">Pick letters column by column from the words, each word's column used once</div>
</div>
    </>
  )
}
