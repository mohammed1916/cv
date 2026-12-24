// Overview visual: AND closest to a target. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1521-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1521-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1521-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1521-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1521-pulse 2.4s ease-in-out infinite}
.p1521-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1521-arrow{font-size:14px;color:var(--primary)}
@keyframes p1521-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1521-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1521-wrap">
  <div className="p1521-row">{[7,5,3,1].map((v,i)=><div key={i} className="p1521-cell" style={{animation:'p1521-pulse 2s '+(i*0.3)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1521-cap">A subarray's AND only loses bits as it grows; sweep the right end and track the values</div>
  <div className="p1521-row"><span className="p1521-cell p1521-hi">target: closest value</span></div>
</div>
    </>
  )
}
