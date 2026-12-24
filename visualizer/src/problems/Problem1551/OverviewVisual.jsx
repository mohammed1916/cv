// Overview visual: Equalise an arithmetic sequence. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1551-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1551-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1551-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1551-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1551-pulse 2.4s ease-in-out infinite}
.p1551-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1551-arrow{font-size:14px;color:var(--primary)}
@keyframes p1551-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1551-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1551-wrap">
  <div className="p1551-row">{[1,3,5].map((v,i)=><div key={i} className="p1551-cell" style={{animation:'p1551-pulse 2s '+(i*0.3)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1551-arrow">move values toward the middle</div>
  <div className="p1551-row">{[3,3,3].map((v,i)=><div key={i} className="p1551-cell p1551-hi">{v}</div>)}</div>
</div>
    </>
  )
}
