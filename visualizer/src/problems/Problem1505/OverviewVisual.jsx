// Overview visual: Swap digits, smallest number. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1505-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1505-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1505-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1505-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1505-pulse 2.4s ease-in-out infinite}
.p1505-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1505-arrow{font-size:14px;color:var(--primary)}
@keyframes p1505-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1505-wrap *{animation:none!important}}
@keyframes p1505-slide{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1505-wrap">
  <div className="p1505-row">{[4,3,2,1].map((v,i)=><div key={i} className="p1505-cell" style={{animation:'p1505-slide 2.4s '+(i*0.2)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1505-cap">Each swap moves a digit one place; with k swaps, bring small digits forward</div>
  <div className="p1505-row"><span className="p1505-cell p1505-hi">1234 after 3 swaps</span></div>
</div>
    </>
  )
}
