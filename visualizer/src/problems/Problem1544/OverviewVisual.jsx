// Overview visual: Remove matching neighbours. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1544-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1544-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1544-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1544-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1544-pulse 2.4s ease-in-out infinite}
.p1544-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1544-arrow{font-size:14px;color:var(--primary)}
@keyframes p1544-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1544-wrap *{animation:none!important}}
@keyframes p1544-fade{0%,100%{opacity:1}50%{opacity:.15}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1544-wrap">
  <div className="p1544-row">{['a','A','b','B'].map((c,i)=><div key={i} className="p1544-cell" style={{animation:i<2?'p1544-fade 2.4s infinite':'none'}}>{c}</div>)}</div>
  <div className="p1544-cap">A pair of the same letter in two cases vanishes; repeat until none remain</div>
</div>
    </>
  )
}
