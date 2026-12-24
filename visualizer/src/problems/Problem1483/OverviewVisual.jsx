// Overview visual: Climb k ancestors. Own wording; loops gently and stops under reduced motion.
const CSS = `.p1483-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;color:var(--text);font-size:13px;min-height:150px;justify-content:center}
.p1483-row{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.p1483-cell{min-width:34px;padding:5px 7px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;background:var(--surface2);color:var(--text)}
.p1483-hi{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent);animation:p1483-pulse 2.4s ease-in-out infinite}
.p1483-cap{color:var(--text-dim);font-size:12px;text-align:center}
.p1483-arrow{font-size:14px;color:var(--primary)}
@keyframes p1483-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media (prefers-reduced-motion: reduce){.p1483-wrap *{animation:none!important}}
@keyframes p1483-rise{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}`

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1483-wrap">
  <div className="p1483-row"><div className="p1483-cell">root</div></div>
  <div className="p1483-row"><div className="p1483-cell">p1</div></div>
  <div className="p1483-row"><div className="p1483-cell">p2</div></div>
  <div className="p1483-row"><div className="p1483-cell p1483-hi">node</div><span className="p1483-arrow" style={{animation:'p1483-rise 2.4s infinite'}}>&uarr; k steps</span></div>
  <div className="p1483-cap">A query climbs k parent links from the node</div>
</div>
    </>
  )
}
