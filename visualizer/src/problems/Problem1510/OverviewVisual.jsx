// Overview visual: Square-stone game. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1510-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1510-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1510-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1510-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1510-pulse 2.4s ease-in-out infinite}
.p1510-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1510-arrow{font-size:14px;color:var(--primary)}
@keyframes p1510-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1510-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1510-wrap">
  <div className="p1510-row"><span className="p1510-cell">stones: 7</span><span className="p1510-arrow">take 1, 4 or 9</span></div>
  <div className="p1510-row">{[1,4,9].map(v=><div key={v} className="p1510-cell p1510-hi" style={{animation:'p1510-pulse 2s '+(v*0.1)+'s infinite'}}>{v}</div>)}</div>
  <div className="p1510-cap">The player who cannot move loses: win by leaving a losing count</div>
</div>
    </>
  )
}
