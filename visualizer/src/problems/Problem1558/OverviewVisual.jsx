// Overview visual: Operations to build an array. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1558-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1558-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1558-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1558-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1558-pulse 2.4s ease-in-out infinite}
.p1558-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1558-arrow{font-size:14px;color:var(--primary)}
@keyframes p1558-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1558-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1558-wrap">
  <div className="p1558-row"><span className="p1558-cell">0</span><span className="p1558-arrow">+1</span><span className="p1558-cell">1</span><span className="p1558-arrow">x2</span><span className="p1558-cell p1558-hi">2</span></div>
  <div className="p1558-cap">Count increments and doublings needed to build each value from zeros</div>
</div>
    </>
  )
}
