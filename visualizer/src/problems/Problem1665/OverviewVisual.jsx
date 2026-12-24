// Overview visual: Task order for least start energy. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1665-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1665-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1665-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1665-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1665-pulse 2.4s ease-in-out infinite}
.p1665-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1665-arrow{font-size:14px;color:var(--primary)}
@keyframes p1665-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1665-wrap *{animation:none!important}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1665-wrap">
  <div className="p1665-row"><div className="p1665-cell">task A: need 4</div><span className="p1665-arrow">&rarr;</span><div className="p1665-cell p1665-hi">task B: need 2</div></div>
  <div className="p1665-cap">Some tasks need energy to start and then spend it; order them to keep the starting energy low</div>
</div>
    </>
  )
}
