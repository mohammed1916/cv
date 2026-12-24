// Overview visual: Last step with a run of length m. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1562-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1562-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1562-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1562-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1562-pulse 2.4s ease-in-out infinite}
.p1562-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1562-arrow{font-size:14px;color:var(--primary)}
@keyframes p1562-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1562-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1562-wrap">
  <div className="p1562-row">{[1,0,1,1,1].map((v,i)=><div key={i} className="p1562-cell" style={{background:v?'color-mix(in srgb,var(--primary) 25%,transparent)':undefined,animation:v?'p1562-pulse 2.4s '+(i*0.2)+'s infinite':'none'}}>{v}</div>)}</div>
  <div className="p1562-cap">Track the last moment a block of exactly m ones still exists</div>
</div>
    </>
  )
}
