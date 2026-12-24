// Overview visual: Last ant to fall. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1503-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1503-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1503-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1503-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1503-pulse 2.4s ease-in-out infinite}
.p1503-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1503-arrow{font-size:14px;color:var(--primary)}
@keyframes p1503-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1503-wrap *{animation:none!important}}
@keyframes p1503-walkR{0%,100%{transform:translateX(0)}50%{transform:translateX(40px)}} @keyframes p1503-walkL{0%,100%{transform:translateX(0)}50%{transform:translateX(-40px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1503-wrap">
  <div className="p1503-row" style={{width:'100%',position:'relative',height:50,border:'1px solid var(--border)',borderRadius:6}}>
    <span style={{position:'absolute',left:'20%',fontSize:18,animation:'p1503-walkR 3s infinite'}}>&#128028;</span>
    <span style={{position:'absolute',right:'20%',fontSize:18,animation:'p1503-walkL 3s infinite'}}>&#128028;</span>
  </div>
  <div className="p1503-cap">Ants bounce off each other; the answer is the farthest fall time</div>
</div>
    </>
  )
}
