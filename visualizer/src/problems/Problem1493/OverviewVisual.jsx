// Overview visual: Longest run after one deletion. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1493-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1493-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1493-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1493-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1493-pulse 2.4s ease-in-out infinite}
.p1493-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1493-arrow{font-size:14px;color:var(--primary)}
@keyframes p1493-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1493-wrap *{animation:none!important}}
@keyframes p1493-fade{0%,100%{opacity:.8}50%{opacity:.1}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1493-wrap">
  <div className="p1493-row">{[1,1,0,1,1,1,0,1].map((v,i)=><div key={i} className={'p1493-cell'+(i===2?'':'')} style={{opacity:i===2?0.25:1,animation:i===2?'p1493-fade 2s infinite':'none'}}>{v}</div>)}</div>
  <div className="p1493-cap">Delete one element (fades), then measure the longest run of ones</div>
</div>
    </>
  )
}
